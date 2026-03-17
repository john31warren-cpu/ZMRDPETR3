/**
 * Extract C2O color code mappings from product variants.
 * Run: npx tsx scripts/extract-color-mappings.ts
 *
 * For products with colors.length > 1: variants for a given size are assumed
 * to be in the same order as colors. Parse colorCode from SKU (middle segment).
 */

import { CATEGORY_PRODUCTS } from "../content/products/category-registry";
import type { StaticCatalogProduct } from "../content/products/types";

function parseColorCodeFromSku(sku: string): number | null {
  const parts = sku.split("-");
  if (parts.length < 3) return null;
  const mid = parts[1];
  const n = parseInt(mid ?? "", 10);
  return Number.isNaN(n) ? null : n;
}

function normalizeColorName(name: string): string {
  return name.toLowerCase().trim();
}

function extractMapping(product: StaticCatalogProduct): Record<string, number> | null {
  const colors = product.colors;
  const sizes = product.sizes ?? [];
  const variants = product.variants ?? [];

  if (!colors || colors.length <= 1) return null;
  if (sizes.length === 0) return null;

  const firstSize = sizes[0];
  const variantsForSize = variants.filter((v) => v.size === firstSize);

  if (variantsForSize.length !== colors.length) {
    console.warn(
      `[${product.slug}] variant count (${variantsForSize.length}) != color count (${colors.length})`
    );
    return null;
  }

  const map: Record<string, number> = {};
  for (let i = 0; i < colors.length; i++) {
    const colorName = colors[i]?.name;
    const variant = variantsForSize[i];
    if (!colorName || !variant) continue;
    const code = parseColorCodeFromSku(variant.sku);
    if (code === null) continue;
    map[normalizeColorName(colorName)] = code;
  }
  return Object.keys(map).length > 0 ? map : null;
}

function main() {
  const results: Array<{ slug: string; mapping: Record<string, number> }> = [];

  for (const products of Object.values(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      const mapping = extractMapping(p);
      if (mapping) results.push({ slug: p.slug, mapping });
    }
  }

  // Output as TypeScript object
  console.log("const PRODUCT_COLOR_CODES: Record<string, Record<string, number>> = {");
  for (const { slug, mapping } of results) {
    const entries = Object.entries(mapping)
      .map(([k, v]) => `    "${k}": ${v}`)
      .join(",\n");
    console.log(`  "${slug}": {\n${entries},\n  },`);
  }
  console.log("};");
}

main();
