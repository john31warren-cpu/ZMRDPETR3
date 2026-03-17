/**
 * C2O Stock Feed – fetch and parse CSV stock levels.
 * URL: ${C2O_STOCK_FEED_URL}?pid=${C2O_STOCK_FEED_PID}
 * CSV columns: Product Name, Product Category, Manufacturer Code, Colour, Size, SKU, Is Core, In Stock, Stock Level, ...
 */

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

let cache: {
  data: Map<string, { inStock: boolean; stockLevel: number }>;
  expiresAt: number;
} | null = null;

/**
 * Parse a single CSV line respecting quoted fields.
 */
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

/**
 * Fetch and parse the C2O stock feed CSV.
 * Returns Map<SKU, { inStock, stockLevel }>.
 * On error returns empty Map.
 */
export async function fetchStockFeed(): Promise<
  Map<string, { inStock: boolean; stockLevel: number }>
> {
  const baseUrl = process.env.C2O_STOCK_FEED_URL;
  const pid = process.env.C2O_STOCK_FEED_PID;
  if (!baseUrl || !pid) {
    return new Map();
  }

  const url = `${baseUrl}?pid=${pid}`;
  try {
    const res = await fetch(url, {
      next: { revalidate: 0 },
      headers: { "Cache-Control": "no-store" },
    });
    if (!res.ok) return new Map();

    const text = await res.text();
    const lines = text.split(/\r?\n/);
    const map = new Map<string, { inStock: boolean; stockLevel: number }>();

    // Skip header
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line?.trim()) continue;
      const cols = parseCsvLine(line);
      const sku = cols[5]?.trim(); // SKU column
      if (!sku) continue;

      const inStockRaw = cols[7]?.trim(); // In Stock: 0 or 1
      const stockLevelRaw = cols[8]?.trim(); // Stock Level
      const inStock = inStockRaw === "1";
      const stockLevel = inStock
        ? Math.max(0, Number.parseInt(stockLevelRaw || "0", 10) || 0)
        : 0;

      map.set(sku, { inStock, stockLevel });
    }
    return map;
  } catch {
    return new Map();
  }
}

/**
 * Get stock feed with in-memory cache (TTL 30 min).
 */
async function getCachedStockFeed(): Promise<
  Map<string, { inStock: boolean; stockLevel: number }>
> {
  const now = Date.now();
  if (cache && cache.expiresAt > now) {
    return cache.data;
  }
  const data = await fetchStockFeed();
  cache = {
    data,
    expiresAt: now + CACHE_TTL_MS,
  };
  return data;
}

export type StockInfo = { inStock: boolean; stockLevel: number };

/**
 * Get stock for given SKUs.
 * Returns Record<SKU, { inStock, stockLevel }>.
 * Missing SKUs get { inStock: false, stockLevel: 0 }.
 */
export async function getStockBySkus(
  skus: string[]
): Promise<Record<string, StockInfo>> {
  if (skus.length === 0) return {};
  if (!process.env.C2O_STOCK_FEED_PID) return {};

  const feed = await getCachedStockFeed();
  const result: Record<string, StockInfo> = {};
  const uniqueSkus = [...new Set(skus)];
  for (const sku of uniqueSkus) {
    const info = feed.get(sku);
    result[sku] = info ?? { inStock: false, stockLevel: 0 };
  }
  return result;
}
