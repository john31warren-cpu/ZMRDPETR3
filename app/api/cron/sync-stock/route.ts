import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (const c of line) {
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (inQuotes) {
      current += c;
    } else if (c === ",") {
      result.push(current.trim());
      current = "";
    } else {
      current += c;
    }
  }
  result.push(current.trim());
  return result;
}

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.replace(/^Bearer\s+/i, "").trim();
  return token === secret;
}

/**
 * Sync C2O stock from CSV feed into c2o_sku_stock table.
 * CSV columns: Product Name, Product Category, Colour, Size, SKU, In Stock, Approx Stock Level
 * Secured by CRON_SECRET: Vercel sends it in Authorization header; or use cron-job.org with Bearer token.
 */
async function handleSync(): Promise<NextResponse> {

  const baseUrl =
    process.env.C2O_STOCK_FEED_URL ??
    "https://c2ostock.s3.amazonaws.com/products.csv";
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  const url = `${baseUrl}?pid=${pid}`;

  try {
    const res = await fetch(url, {
      headers: { "Cache-Control": "no-store" },
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: `Stock feed fetch failed: ${res.status}` },
        { status: 502 }
      );
    }

    const text = await res.text();
    const lines = text.split(/\r?\n/);
    const supabase = getServerSupabase();

    // Detect column indices from header (supports multiple CSV formats)
    const header = parseCsvLine(lines[0] ?? "");
    const skuIdx = header.findIndex((c) => c?.toLowerCase().trim() === "sku");
    const inStockIdx = header.findIndex((c) =>
      /in\s*stock/i.test(c?.trim() ?? "")
    );
    const approxIdx = header.findIndex((c) =>
      /approx|stock\s*level/i.test(c?.trim() ?? "")
    );
    const skuCol = skuIdx >= 0 ? skuIdx : 5;
    const inStockCol = inStockIdx >= 0 ? inStockIdx : 7;
    const approxCol = approxIdx >= 0 ? approxIdx : 8;

    let upserted = 0;
    const batchSize = 500;
    const rows: { sku: string; in_stock: boolean; approx_stock_level: string | null }[] = [];

    // Process EVERY row – CSV rows for the same product are not always consecutive
    // (e.g. 4XL/5XL may appear elsewhere in the file). Each row is handled independently.
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line?.trim()) continue;
      const cols = parseCsvLine(line);
      const sku = cols[skuCol]?.trim();
      if (!sku) continue;

      const inStockRaw = cols[inStockCol]?.trim();
      const inStock =
        inStockRaw === "1" ||
        inStockRaw?.toLowerCase() === "yes" ||
        inStockRaw?.toLowerCase() === "true";
      const approxStockLevel = cols[approxCol]?.trim() || null;

      rows.push({ sku, in_stock: inStock, approx_stock_level: approxStockLevel });
    }

    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);
      const { error } = await supabase.from("c2o_sku_stock").upsert(batch, {
        onConflict: "sku",
        ignoreDuplicates: false,
      });
      if (error) {
        console.error("[sync-stock] upsert error:", error);
        return NextResponse.json(
          { error: `DB upsert failed: ${error.message}` },
          { status: 500 }
        );
      }
      upserted += batch.length;
    }

    return NextResponse.json({
      ok: true,
      upserted,
      total: rows.length,
    });
  } catch (e) {
    console.error("[sync-stock] error:", e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Sync failed" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return handleSync();
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return handleSync();
}
