import { CATEGORY_GETTERS } from "./category-registry";
import type { StaticCatalogProduct } from "./types";

/**
 * Get product by slug from any category.
 */
export function getProductBySlug(slug: string): StaticCatalogProduct | null {
  for (const getter of Object.values(CATEGORY_GETTERS)) {
    const product = getter(slug);
    if (product) return product;
  }
  return null;
}
