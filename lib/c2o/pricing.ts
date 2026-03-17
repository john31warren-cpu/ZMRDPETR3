/**
 * C2O Pricing Feed – fetch and parse CSV prices.
 * URL: ${C2O_PRICING_FEED_URL}?pid=${C2O_PRICING_FEED_PID}&key=${C2O_PRICING_FEED_KEY}
 * CSV: SKU, Price, VAT Rate. Special rows: "Printing Application", "Embroidery Application".
 */

import { existsSync, createReadStream } from "fs";
import { createInterface } from "readline";
import { join } from "path";
import { roundToNicePrice } from "lib/pricing/round-price";
import type { ProductPricingTables, PricingTier } from "content/pricing/types";
import { PRICING_TIER_LABELS } from "content/pricing/types";

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const BLANK_MARKUP = Number(process.env.PRICING_BLANK_MARKUP) || 1.4;

let cache: {
  data: Map<string, number>;
  printPrice: number | null;
  embroideryPrice: number | null;
  expiresAt: number;
} | null = null;

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let current = "";
  let inQuotes = false;
  for (const c of line) {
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
  return s.replace(/^"|"$/g, "").trim();
}

/**
 * Fetch pricing from C2O API. Returns Map<SKU, price> and special prices.
 */
async function fetchPricingFeed(): Promise<{
  prices: Map<string, number>;
  printPrice: number | null;
  embroideryPrice: number | null;
}> {
  const url = process.env.C2O_PRICING_FEED_URL;
  const pid = process.env.C2O_PRICING_FEED_PID;
  const key = process.env.C2O_PRICING_FEED_KEY;

  if (url && pid && key) {
    try {
      const fullUrl = `${url}?pid=${pid}&key=${key}`;
      const res = await fetch(fullUrl, {
        next: { revalidate: 0 },
        headers: { "Cache-Control": "no-store" },
      });
      if (!res.ok) return parseLocalPricingFile();

      const text = await res.text();
      const lines = text.split(/\r?\n/);
      const prices = new Map<string, number>();
      let printPrice: number | null = null;
      let embroideryPrice: number | null = null;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (!line?.trim()) continue;
        if (line.startsWith("(")) continue; // skip comment
        const row = parseCsvLine(line);
        const sku = trimQuotes(row[0] ?? "");
        const priceStr = trimQuotes(row[1] ?? "");
        const price = parseFloat(priceStr);
        if (Number.isNaN(price)) continue;

        if (sku === "SKU") continue; // header
        if (sku === "Printing Application") {
          printPrice = price;
        } else if (sku === "Embroidery Application") {
          embroideryPrice = price;
        } else if (sku) {
          prices.set(sku, price);
        }
      }
      return { prices, printPrice, embroideryPrice };
    } catch {
      return parseLocalPricingFile();
    }
  }
  return parseLocalPricingFile();
}

/**
 * Parse local pricing file (fallback when env not set).
 */
async function parseLocalPricingFile(): Promise<{
  prices: Map<string, number>;
  printPrice: number | null;
  embroideryPrice: number | null;
}> {
  const path = join(process.cwd(), "pricing (1).csv");
  const prices = new Map<string, number>();
  let printPrice: number | null = null;
  let embroideryPrice: number | null = null;

  if (!existsSync(path)) {
    return { prices, printPrice, embroideryPrice };
  }

  const rl = createInterface({
    input: createReadStream(path, { encoding: "utf-8" }),
    crlfDelay: Infinity,
  });

  let headerSkipped = false;
  for await (const line of rl) {
    if (!line.trim()) continue;
    if (line.startsWith("(")) continue;
    const row = parseCsvLine(line);
    if (!headerSkipped) {
      headerSkipped = true;
      continue;
    }
    const sku = trimQuotes(row[0] ?? "");
    const priceStr = trimQuotes(row[1] ?? "");
    const price = parseFloat(priceStr);
    if (Number.isNaN(price)) continue;
    if (sku === "SKU") continue; // header

    if (sku === "Printing Application") {
      printPrice = price;
    } else if (sku === "Embroidery Application") {
      embroideryPrice = price;
    } else if (sku) {
      prices.set(sku, price);
    }
  }
  return { prices, printPrice, embroideryPrice };
}

async function getCachedPricing(): Promise<{
  prices: Map<string, number>;
  printPrice: number | null;
  embroideryPrice: number | null;
}> {
  const now = Date.now();
  if (cache && cache.expiresAt > now) {
    return {
      prices: cache.data,
      printPrice: cache.printPrice,
      embroideryPrice: cache.embroideryPrice,
    };
  }
  const { prices, printPrice, embroideryPrice } = await fetchPricingFeed();
  cache = {
    data: prices,
    printPrice,
    embroideryPrice,
    expiresAt: now + CACHE_TTL_MS,
  };
  return { prices, printPrice, embroideryPrice };
}

/**
 * Raw C2O base price for a SKU. Null if not found.
 */
export async function getPriceBySku(sku: string): Promise<number | null> {
  const { prices } = await getCachedPricing();
  const p = prices.get(sku.trim());
  return p ?? null;
}

/**
 * Printing Application price from feed. Exact C2O value, no mark-up.
 */
export async function getPrintingApplicationPrice(): Promise<number | null> {
  const { printPrice } = await getCachedPricing();
  return printPrice;
}

/**
 * Embroidery Application price from feed. Exact C2O value, no mark-up.
 */
export async function getEmbroideryApplicationPrice(): Promise<number | null> {
  const { embroideryPrice } = await getCachedPricing();
  return embroideryPrice;
}

/**
 * Display price for blank product: base × mark-up × nice rounding.
 */
export async function getDisplayPriceForSku(sku: string): Promise<number | null> {
  const base = await getPriceBySku(sku);
  if (base == null) return null;
  const withMarkup = base * BLANK_MARKUP;
  return roundToNicePrice(withMarkup);
}

/**
 * Build pricing tables from C2O feed for a product.
 * Blank: base × mark-up × round (same for all tiers).
 * Print/Embroidery: exact from feed.
 */
export async function getPricingTablesForProduct(
  variantSkus: string[]
): Promise<ProductPricingTables | null> {
  if (variantSkus.length === 0) return null;
  const firstSku = variantSkus[0];
  if (!firstSku) return null;
  const base = await getPriceBySku(firstSku);
  if (base == null) return null;

  const blankDisplay = roundToNicePrice(base * BLANK_MARKUP);
  const blankTier: PricingTier = { price: blankDisplay };
  const blank = PRICING_TIER_LABELS.map(() => blankTier);

  const printPrice = await getPrintingApplicationPrice();
  const printTier: PricingTier = { price: printPrice };
  const print = PRICING_TIER_LABELS.map(() => printTier);

  const embroideryPrice = await getEmbroideryApplicationPrice();
  const embroideryTier: PricingTier = { price: embroideryPrice };
  const embroidery = PRICING_TIER_LABELS.map(() => embroideryTier);

  return {
    blank,
    print,
    embroidery,
  };
}
