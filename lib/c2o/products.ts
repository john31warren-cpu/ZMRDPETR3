/**
 * C2O Products Feed – fetch and parse CSV (products, allowed positions, customisations).
 * URL: ${C2O_PRODUCTS_FEED_URL}?pid=${C2O_PRODUCTS_FEED_PID}&key=${C2O_PRODUCTS_FEED_KEY}
 * Fallback: local products (1).csv for local development.
 * CSV columns: Product Name (0), Product Category (1), Manufacturer Code (2), Colour (3),
 * Size (4), SKU (5), Is Core (6), In Stock (7), Stock Level (8), Image URL (9),
 * Allowed Customisations (10), Allowed Positions (11).
 */

import { createReadStream, existsSync } from "fs";
import { join } from "path";
import { createInterface } from "readline";

export type C2OProduct = {
  productName: string;
  sku: string;
  imageUrl: string;
  allowedPositions: string;
  allowedCustomisations: string;
};

export type C2OProductSummary = {
  productName: string;
  manufacturerCode: string;
  imageUrl: string;
  defaultSku: string;
};

type ProductRow = {
  productName: string;
  category: string;
  manufacturerCode: string;
  sku: string;
  imageUrl: string;
  allowedCustomisations: string;
  allowedPositions: string;
};

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

let cache: {
  rows: ProductRow[];
  expiresAt: number;
} | null = null;

function parseCSVLine(line: string): string[] {
  const out: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (inQuotes) {
      current += c;
    } else if (c === ",") {
      out.push(current.trim());
      current = "";
    } else {
      current += c;
    }
  }
  out.push(current.trim());
  return out;
}

function trimQuotes(s: string): string {
  return (s ?? "").replace(/^"|"$/g, "").trim();
}

function parseRow(row: string[]): ProductRow {
  const nameIdx = 0;
  const categoryIdx = 1;
  const manufacturerIdx = 2;
  const skuIdx = 5;
  const imageUrlIdx = 9;
  const allowedCustomisationsIdx = 10;
  const allowedPositionsIdx = 11;
  return {
    productName: trimQuotes(row[nameIdx] ?? ""),
    category: trimQuotes(row[categoryIdx] ?? ""),
    manufacturerCode: trimQuotes(row[manufacturerIdx] ?? ""),
    sku: trimQuotes(row[skuIdx] ?? ""),
    imageUrl: trimQuotes(row[imageUrlIdx] ?? ""),
    allowedCustomisations: trimQuotes(row[allowedCustomisationsIdx] ?? ""),
    allowedPositions: trimQuotes(row[allowedPositionsIdx] ?? ""),
  };
}

function rowsToC2OProduct(row: ProductRow): C2OProduct {
  return {
    productName: row.productName,
    sku: row.sku,
    imageUrl: row.imageUrl,
    allowedPositions: row.allowedPositions,
    allowedCustomisations: row.allowedCustomisations,
  };
}

/**
 * Fetch products from C2O API.
 * Priority: C2O_PRODUCTS_FEED_* (if set) → C2O stock feed (products.csv, same structure + Allowed Positions) → products (1).csv
 */
async function fetchProductsFeed(): Promise<ProductRow[]> {
  let fullUrl: string | null = null;

  const productsUrl = process.env.C2O_PRODUCTS_FEED_URL;
  const productsPid = process.env.C2O_PRODUCTS_FEED_PID;
  const productsKey = process.env.C2O_PRODUCTS_FEED_KEY;

  if (productsUrl && productsPid && productsKey) {
    fullUrl = `${productsUrl}?pid=${productsPid}&key=${productsKey}`;
  } else {
    // Stock feed (products.csv) has same columns including Allowed Positions – use it
    const stockUrl = process.env.C2O_STOCK_FEED_URL ?? "https://c2ostock.s3.amazonaws.com/products.csv";
    const stockPid = process.env.C2O_STOCK_FEED_PID ?? process.env.C2O_PRODUCTS_FEED_PID ?? "2810";
    fullUrl = `${stockUrl}?pid=${stockPid}`;
  }

  if (fullUrl) {
    try {
      const res = await fetch(fullUrl, {
        next: { revalidate: 0 },
        headers: { "Cache-Control": "no-store" },
      });
      if (!res.ok) return parseLocalProductsFile();

      const text = await res.text();
      const lines = text.split(/\r?\n/);
      const rows: ProductRow[] = [];
      let headerDone = false;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line?.trim()) continue;
        const row = parseCSVLine(line);
        if (!headerDone) {
          headerDone = true;
          continue;
        }
        rows.push(parseRow(row));
      }
      return rows;
    } catch {
      return parseLocalProductsFile();
    }
  }
  return parseLocalProductsFile();
}

/**
 * Parse local products file (fallback when env not set).
 */
async function parseLocalProductsFile(): Promise<ProductRow[]> {
  const path = join(process.cwd(), "products (1).csv");
  if (!existsSync(path)) return [];

  const rows: ProductRow[] = [];
  const rl = createInterface({
    input: createReadStream(path, { encoding: "utf-8" }),
    crlfDelay: Infinity,
  });

  let headerDone = false;
  for await (const line of rl) {
    if (!line?.trim()) continue;
    const row = parseCSVLine(line);
    if (!headerDone) {
      headerDone = true;
      continue;
    }
    rows.push(parseRow(row));
  }
  return rows;
}

async function getCachedRows(): Promise<ProductRow[]> {
  const now = Date.now();
  if (cache && cache.expiresAt > now) {
    return cache.rows;
  }
  const rows = await fetchProductsFeed();
  cache = { rows, expiresAt: now + CACHE_TTL_MS };
  return rows;
}

export function getProductsFilePath(): string {
  return join(process.cwd(), "products (1).csv");
}

export async function getProductBySku(sku: string): Promise<C2OProduct | null> {
  const normalizedSku = sku.trim();
  if (!normalizedSku) return null;

  const rows = await getCachedRows();
  let row: ProductRow | undefined = rows.find((r) => r.sku === normalizedSku);
  if (!row) {
    const base = normalizedSku.split("-")[0];
    if (base) {
      row = rows.find(
        (r) => r.sku === base || r.sku.startsWith(base + "-")
      );
    }
  }
  return row ? rowsToC2OProduct(row) : null;
}

export async function getProductsBySkus(skus: string[]): Promise<C2OProduct[]> {
  const wanted = new Set(skus.map((s) => s.trim()).filter(Boolean));
  if (wanted.size === 0) return [];

  const rows = await getCachedRows();
  const order = [...wanted];
  const results: C2OProduct[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    if (wanted.has(row.sku) && !seen.has(row.sku)) {
      seen.add(row.sku);
      results.push(rowsToC2OProduct(row));
      if (seen.size === wanted.size) break;
    }
  }

  return order
    .map((sku) => results.find((p) => p.sku === sku))
    .filter((p): p is C2OProduct => p != null);
}

export async function getProductsByCategory(
  categoryId: number,
  limit?: number
): Promise<C2OProductSummary[]> {
  const rows = await getCachedRows();
  const seen = new Map<string, C2OProductSummary>();

  for (const row of rows) {
    if (limit !== undefined && seen.size >= limit) break;
    if (row.category !== String(categoryId)) continue;
    const key = `${row.productName}|${row.manufacturerCode}`;
    if (seen.has(key)) continue;
    seen.set(key, {
      productName: row.productName,
      manufacturerCode: row.manufacturerCode,
      imageUrl: row.imageUrl,
      defaultSku: row.sku,
    });
  }
  return Array.from(seen.values());
}
