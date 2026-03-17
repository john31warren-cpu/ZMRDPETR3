/**
 * Generate full PRODUCT_COLOR_CODES by merging:
 * 1. Variant-based extraction (products with full variant data)
 * 2. CSV-based extraction (products matched by base SKU)
 *
 * Run: npx tsx scripts/generate-color-codes.ts
 * Then copy the output into lib/c2o/color-codes.ts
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

async function fromVariants(): Promise<Record<string, Record<string, number>>> {
  const results: Record<string, Record<string, number>> = {};
  for (const products of Object.values(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      const colors = p.colors;
      const sizes = p.sizes ?? [];
      const variants = p.variants ?? [];
      if (!colors || colors.length <= 1 || sizes.length === 0) continue;
      const firstSize = sizes[0];
      const variantsForSize = variants.filter((v) => v.size === firstSize);
      if (variantsForSize.length !== colors.length) continue;
      const map: Record<string, number> = {};
      for (let i = 0; i < colors.length; i++) {
        const colorName = colors[i]?.name;
        const variant = variantsForSize[i];
        if (!colorName || !variant) continue;
        const code = parseColorCodeFromSku(variant.sku);
        if (code === null) continue;
        map[normalizeColorName(colorName)] = code;
      }
      if (Object.keys(map).length > 0) results[p.slug] = map;
    }
  }
  return results;
}

async function fromCsv(): Promise<Record<string, Record<string, number>>> {
  const baseUrl =
    process.env.C2O_STOCK_FEED_URL ??
    "https://c2ostock.s3.amazonaws.com/products.csv";
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  const res = await fetch(`${baseUrl}?pid=${pid}`, {
    headers: { "Cache-Control": "no-store" },
  });
  if (!res.ok) return {};
  const text = await res.text();
  const lines = text.split(/\r?\n/);
  const header = parseCsvLine(lines[0] ?? "");
  const colourIdx = header.findIndex((c) =>
    /colour|color/i.test(c?.trim() ?? "")
  );
  const skuIdx = header.findIndex((c) => c?.toLowerCase().trim() === "sku");
  const colourCol = colourIdx >= 0 ? colourIdx : 3;
  const skuCol = skuIdx >= 0 ? skuIdx : 5;

  // Process entire CSV – rows for the same product are not always consecutive
  const csvByBase = new Map<string, Map<string, number>>();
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
    if (!csvByBase.has(base)) csvByBase.set(base, new Map());
    csvByBase.get(base)!.set(normalizeColorName(colour), code);
  }

  const results: Record<string, Record<string, number>> = {};
  for (const products of Object.values(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      const colors = p.colors;
      if (!colors || colors.length <= 1) continue;
      const base = getBaseFromSku(p.sku);
      if (!base) continue;
      const csvMap = csvByBase.get(base);
      if (!csvMap) continue;
      const mapping: Record<string, number> = {};
      for (const c of colors) {
        const code = csvMap.get(normalizeColorName(c.name));
        if (code != null) mapping[normalizeColorName(c.name)] = code;
      }
      if (Object.keys(mapping).length > 0) results[p.slug] = mapping;
    }
  }
  return results;
}

function formatMap(map: Record<string, number>): string {
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `    "${k}": ${v}`)
    .join(",\n");
}

async function main() {
  const [variantMaps, csvMaps] = await Promise.all([
    fromVariants(),
    fromCsv(),
  ]);

  const merged: Record<string, Record<string, number>> = { ...csvMaps };
  for (const [slug, map] of Object.entries(variantMaps)) {
    merged[slug] = map;
  }

  const slugs = Object.keys(merged).sort();
  console.log(`// Generated: ${slugs.length} products with color mappings\n`);
  console.log("const PRODUCT_COLOR_CODES: Record<string, Record<string, number>> = {");
  for (const slug of slugs) {
    const map = merged[slug]!;
    console.log(`  "${slug}": {\n${formatMap(map)},\n  },`);
  }
  console.log("};");
}

main().catch(console.error);
