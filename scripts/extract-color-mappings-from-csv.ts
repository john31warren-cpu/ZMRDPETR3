/**
 * Extract C2O color mappings from products CSV by base SKU.
 * Run: C2O_STOCK_FEED_URL=... C2O_STOCK_FEED_PID=... npx tsx scripts/extract-color-mappings-from-csv.ts
 *
 * Matches products to CSV rows by base SKU (e.g. 594 from 594-1-11).
 * CSV columns: Product Name, Product Category, Manufacturer Code, Colour, Size, SKU
 */

import { CATEGORY_PRODUCTS } from "../content/products/category-registry";
import type { StaticCatalogProduct } from "../content/products/types";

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

function getBaseFromSku(sku: string): string | null {
  const parts = sku.split("-");
  return parts[0]?.trim() || null;
}

function parseColorCodeFromSku(sku: string): number | null {
  const parts = sku.split("-");
  if (parts.length < 3) return null;
  const n = parseInt(parts[1] ?? "", 10);
  return Number.isNaN(n) ? null : n;
}

function normalizeColorName(name: string): string {
  return name.toLowerCase().trim();
}

async function main() {
  const baseUrl =
    process.env.C2O_STOCK_FEED_URL ??
    "https://c2ostock.s3.amazonaws.com/products.csv";
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  const url = `${baseUrl}?pid=${pid}`;

  const res = await fetch(url, { headers: { "Cache-Control": "no-store" } });
  if (!res.ok) {
    console.error("Failed to fetch CSV:", res.status);
    process.exit(1);
  }
  const text = await res.text();
  const lines = text.split(/\r?\n/);
  const header = parseCsvLine(lines[0] ?? "");
  const productNameIdx = header.findIndex((c) =>
    /product\s*name/i.test(c?.trim() ?? "")
  );
  const colourIdx = header.findIndex((c) =>
    /colour|color/i.test(c?.trim() ?? "")
  );
  const skuIdx = header.findIndex((c) => c?.toLowerCase().trim() === "sku");
  const pnCol = productNameIdx >= 0 ? productNameIdx : 0;
  const colourCol = colourIdx >= 0 ? colourIdx : 3;
  const skuCol = skuIdx >= 0 ? skuIdx : 5;

  // Build CSV: base -> Map<normalizedColour, colorCode>
  // Process entire CSV – rows for the same product are not always consecutive
  const csvByBase = new Map<
    string,
    Map<string, number>
  >();
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line?.trim()) continue;
    const cols = parseCsvLine(line);
    const sku = cols[skuCol]?.trim();
    const colour = cols[colourCol]?.trim();
    if (!sku || !colour) continue;
    const base = getBaseFromSku(sku);
    const code = parseColorCodeFromSku(sku);
    if (!base || code === null) continue;
    if (!csvByBase.has(base)) {
      csvByBase.set(base, new Map());
    }
    const key = normalizeColorName(colour);
    csvByBase.get(base)!.set(key, code);
  }

  // For each product with colors > 1, try to get mapping from CSV
  const results: Array<{
    slug: string;
    mapping: Record<string, number>;
    matched: number;
    total: number;
  }> = [];

  for (const products of Object.values(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      const colors = p.colors;
      if (!colors || colors.length <= 1) continue;

      const base = getBaseFromSku(p.sku);
      if (!base) continue;

      const csvMap = csvByBase.get(base);
      if (!csvMap) continue;

      const mapping: Record<string, number> = {};
      let matched = 0;
      for (const c of colors) {
        const key = normalizeColorName(c.name);
        const code = csvMap.get(key);
        if (code != null) {
          mapping[key] = code;
          matched++;
        }
      }
      if (matched > 0) {
        results.push({
          slug: p.slug,
          mapping,
          matched,
          total: colors.length,
        });
      }
    }
  }

  // Output new mappings (exclude those already in color-codes from variant extraction)
  const existing = new Set([
    "fruit-of-the-loom-premium-100-cotton-pique-polo",
    "fruit-of-the-loom-mens-polycotton-polo-shirt",
    "regatta-mens-pro-50-50-pique-polo-shirt",
    "russell-ladies-pique-polo",
    "russell-pique-polo-shirt",
    "russell-polo-sweatshirt",
    "uneek-long-sleeve-pique-polo",
    "uneek-polo-shirt-classic-pique",
    "uneek-polo-shirt-jersey",
    "uneek-polo-shirt-ladies",
    "fruit-of-the-loom-long-sleeve-pique-polo-shirt",
  ]);

  const toAdd = results.filter((r) => !existing.has(r.slug));
  console.log(
    `Found ${toAdd.length} products with CSV mappings (${results.length} total, ${results.length - toAdd.length} already have variant-based mapping)\n`
  );
  for (const { slug, mapping, matched, total } of toAdd) {
    const pct = total > 0 ? Math.round((matched / total) * 100) : 0;
    console.log(`  ${slug}: ${matched}/${total} colors (${pct}%)`);
  }
  console.log("\n// Add to PRODUCT_COLOR_CODES:\n");
  for (const { slug, mapping } of toAdd) {
    const entries = Object.entries(mapping)
      .map(([k, v]) => `    "${k}": ${v}`)
      .join(",\n");
    console.log(`  "${slug}": {\n${entries},\n  },`);
  }
}

main().catch(console.error);
