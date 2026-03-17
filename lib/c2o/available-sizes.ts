import { getC2oColorCode } from "lib/c2o/color-codes";
import type { ProductColor, StaticCatalogProduct } from "content/products/types";

export type StockBySku = Record<
  string,
  { inStock: boolean; stockLevel: number }
>;

/**
 * Parse C2O SKU (base-colorCode-sizeCode) into parts.
 * Returns null if format is invalid.
 */
function parseSku(sku: string): { colorCode: string; sizeCode: string } | null {
  const parts = sku.split("-");
  if (parts.length < 3) return null;
  const colorCode = parts[1] ?? "";
  const sizeCode = parts[parts.length - 1] ?? "";
  return { colorCode, sizeCode };
}

/**
 * Build sizeCode → size from product variants.
 * Variants use SKU pattern base-colorCode-sizeCode; last segment = sizeCode.
 */
function buildSizeCodeToSize(
  product: StaticCatalogProduct
): Map<string, string> {
  const map = new Map<string, string>();
  for (const v of product.variants ?? []) {
    const parts = v.sku.split("-");
    const sizeCode = parts.at(-1) ?? "";
    if (sizeCode) map.set(sizeCode, v.size);
  }
  return map;
}

/**
 * Build colorCode → colorIndex for product colors.
 * Uses getC2oColorCode when available; otherwise colorIndex+1.
 * @param effectiveColors - When provided (e.g. from mockups), use instead of product.colors
 */
function buildColorCodeToIndex(
  product: StaticCatalogProduct,
  effectiveColors?: ProductColor[]
): Map<string, number> {
  const map = new Map<string, number>();
  const colors = effectiveColors ?? product.colors ?? [];
  if (colors.length === 0) {
    map.set("1", 0);
    return map;
  }
  for (let i = 0; i < colors.length; i++) {
    const name = colors[i]?.name;
    const code =
      name && product.slug
        ? getC2oColorCode(product.slug, name)
        : undefined;
    const colorCode = String(code ?? i + 1);
    map.set(colorCode, i);
  }
  return map;
}

/**
 * Get available sizes per color based on C2O stock (c2o_sku_stock).
 * Only sizes that exist in C2O are returned for each color.
 *
 * Fallback: when stockBySku is empty, returns product.sizes for all colors
 * (backward compatibility).
 * @param effectiveColors - When provided (e.g. from mockups), use instead of product.colors
 */
export function getAvailableSizesByColor(
  product: StaticCatalogProduct,
  stockBySku: StockBySku,
  effectiveColors?: ProductColor[]
): Map<number, Set<string>> {
  const colors = effectiveColors ?? product.colors ?? [];
  const fallbackSizes = new Set(product.sizes ?? []);
  const colorCount = Math.max(1, colors.length);
  const result = new Map<number, Set<string>>();

  if (Object.keys(stockBySku).length === 0) {
    for (let i = 0; i < colorCount; i++) {
      result.set(i, new Set(fallbackSizes));
    }
    return result;
  }

  const sizeCodeToSize = buildSizeCodeToSize(product);
  const colorCodeToIndex = buildColorCodeToIndex(product, effectiveColors);

  for (const sku of Object.keys(stockBySku)) {
    const parsed = parseSku(sku);
    if (!parsed) continue;
    const { colorCode, sizeCode } = parsed;
    const colorIndex = colorCodeToIndex.get(colorCode);
    const size = sizeCodeToSize.get(sizeCode);
    if (colorIndex === undefined || !size) continue;
    if (!result.has(colorIndex)) result.set(colorIndex, new Set());
    result.get(colorIndex)!.add(size);
  }

  for (let i = 0; i < colorCount; i++) {
    if (!result.has(i)) result.set(i, new Set());
  }

  return result;
}
