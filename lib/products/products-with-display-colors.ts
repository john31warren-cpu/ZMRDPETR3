import type { StaticCatalogProduct } from "content/products/types";
import { getColorsWithMockups } from "lib/editor/get-colors-with-mockups";

/**
 * Returns products with colors filtered by mockup existence.
 * Only colors that have mockups are shown (same as product page).
 * Products without mockups get empty colors array.
 * Uses real product images (product.colors[].image), not mockup images.
 */
export function getProductsWithDisplayColors(
  products: StaticCatalogProduct[]
): StaticCatalogProduct[] {
  return products.map((p) => {
    const { colors } = getColorsWithMockups(p.slug, p.colors ?? []);
    return { ...p, colors };
  });
}
