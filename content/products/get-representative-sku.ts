import { getC2oColorCode } from "lib/c2o/color-codes";
import type { ProductColor, StaticCatalogProduct } from "./types";

/**
 * Representative C2O SKU for a cart line: first size with qty > 0, for the selected colour.
 * Used by "Edit design" in cart. Pattern: base-{colorCode}-{sizeCode} (e.g. 658-5-11).
 * Uses product-specific C2O color mapping when available; otherwise falls back to colorIndex+1.
 * @param colorName - When provided (e.g. from mockup colors), use for C2O lookup instead of product.colors
 */
export function getRepresentativeSku(
  product: StaticCatalogProduct,
  colorIndex: number,
  sizeBreakdown: Record<string, number>,
  colorName?: string
): string {
  const firstWithQty = Object.entries(sizeBreakdown).find(([, q]) => q > 0);
  if (!firstWithQty) return product.sku;
  const [size] = firstWithQty;
  const variant = product.variants?.find((v) => v.size === size);
  if (!variant) return product.sku;
  const parts = variant.sku.split("-");
  const sizeCode = parts.at(-1) ?? "";
  const base = parts[0];

  const resolvedColorName =
    colorName ?? product.colors?.[colorIndex]?.name;
  const mappedColorCode =
    resolvedColorName && product.slug
      ? getC2oColorCode(product.slug, resolvedColorName)
      : undefined;

  const colorCode = mappedColorCode ?? colorIndex + 1;
  return `${base}-${colorCode}-${sizeCode}`;
}

/**
 * Collect all SKUs for a product (all color × size combinations).
 * Used to fetch stock levels from C2O feed.
 * @param effectiveColors - When provided (e.g. from mockups), use these instead of product.colors
 */
export function getAllSkusForProduct(
  product: StaticCatalogProduct,
  effectiveColors?: ProductColor[]
): string[] {
  const sizes = product.sizes ?? [];
  const colors = effectiveColors ?? product.colors;
  const skus = new Set<string>();

  if (colors && colors.length > 0) {
    for (let ci = 0; ci < colors.length; ci++) {
      const colorName = colors[ci]?.name;
      for (const size of sizes) {
        skus.add(getSkuForSizeAndColor(product, size, ci, colorName));
      }
    }
  } else {
    for (const size of sizes) {
      skus.add(getSkuForSizeAndColor(product, size, 0));
    }
  }
  return Array.from(skus);
}

/**
 * C2O SKU for a specific size and color.
 * Used when building C2O order line items per size.
 */
export function getSkuForSizeAndColor(
  product: StaticCatalogProduct,
  size: string,
  colorIndex: number,
  colorName?: string
): string {
  const variant = product.variants?.find((v) => v.size === size);
  if (!variant) return product.sku;
  const parts = variant.sku.split("-");
  const sizeCode = parts.at(-1) ?? "";
  const base = parts[0];

  const mappedColorCode =
    colorName && product.slug
      ? getC2oColorCode(product.slug, colorName)
      : undefined;
  const colorCode = mappedColorCode ?? colorIndex + 1;
  return `${base}-${colorCode}-${sizeCode}`;
}
