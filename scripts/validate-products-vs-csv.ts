/**
 * Validate product definitions against C2O CSV.
 * Ensures sizes and variants cover all SKUs from CSV.
 *
 * Run: npx tsx scripts/validate-products-vs-csv.ts
 */

import { CATEGORY_PRODUCTS } from "../content/products/category-registry";
import { getAllSkusForProduct } from "../content/products/get-representative-sku";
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

async function main() {
  const baseUrl =
    process.env.C2O_STOCK_FEED_URL ??
    "https://c2ostock.s3.amazonaws.com/products.csv";
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  const res = await fetch(`${baseUrl}?pid=${pid}`, {
    headers: { "Cache-Control": "no-store" },
  });
  if (!res.ok) {
    console.error("Failed to fetch CSV:", res.status);
    process.exit(1);
  }
  const text = await res.text();
  const lines = text.split(/\r?\n/);
  const header = parseCsvLine(lines[0] ?? "");
  const skuIdx = header.findIndex((c) => c?.toLowerCase().trim() === "sku");
  const sizeIdx = header.findIndex((c) =>
    /^size$/i.test(c?.trim() ?? "")
  );
  const skuCol = skuIdx >= 0 ? skuIdx : 5;
  const sizeCol = sizeIdx >= 0 ? sizeIdx : 4;

  // Collect all SKUs and sizes per base – scan ENTIRE CSV (rows are not consecutive per product)
  const csvByBase = new Map<
    string,
    { skus: Set<string>; sizes: Set<string> }
  >();
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line?.trim()) continue;
    const cols = parseCsvLine(line);
    const sku = cols[skuCol]?.trim();
    const size = cols[sizeCol]?.trim();
    if (!sku) continue;
    const base = getBaseFromSku(sku);
    if (!base) continue;
    if (!csvByBase.has(base)) {
      csvByBase.set(base, { skus: new Set(), sizes: new Set() });
    }
    csvByBase.get(base)!.skus.add(sku);
    if (size) csvByBase.get(base)!.sizes.add(size);
  }

  const issues: string[] = [];
  let checked = 0;

  for (const products of Object.values(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      const base = getBaseFromSku(p.sku);
      if (!base) continue;
      const csv = csvByBase.get(base);
      if (!csv) continue;
      checked++;

      const productSkus = new Set(getAllSkusForProduct(p));
      const productSizes = new Set(p.sizes ?? []);

      // Check: every CSV SKU for this base should be in productSkus
      const missingInProduct: string[] = [];
      for (const sku of csv.skus) {
        if (!productSkus.has(sku)) missingInProduct.push(sku);
      }
      if (missingInProduct.length > 0) {
        issues.push(
          `[${p.slug}] ${missingInProduct.length} CSV SKUs not in product: ${missingInProduct.slice(0, 5).join(", ")}${missingInProduct.length > 5 ? "..." : ""}`
        );
      }

      // Check: every CSV size should be in product.sizes
      const missingSizes: string[] = [];
      for (const size of csv.sizes) {
        if (!productSizes.has(size)) missingSizes.push(size);
      }
      if (missingSizes.length > 0) {
        issues.push(
          `[${p.slug}] Missing sizes in product.sizes: ${missingSizes.join(", ")}`
        );
      }

      // Check: every product size should have a variant
      const variantSizes = new Set(
        (p.variants ?? []).map((v) => v.size)
      );
      const missingVariants: string[] = [];
      for (const size of productSizes) {
        if (!variantSizes.has(size)) missingVariants.push(size);
      }
      if (missingVariants.length > 0) {
        issues.push(
          `[${p.slug}] Missing variants for sizes: ${missingVariants.join(", ")}`
        );
      }
    }
  }

  console.log(`Checked ${checked} products against CSV.\n`);
  if (issues.length === 0) {
    console.log("✓ No issues found.");
    return;
  }
  console.log(`Found ${issues.length} issue(s):\n`);
  issues.forEach((i) => console.log(i));
}

main().catch(console.error);
