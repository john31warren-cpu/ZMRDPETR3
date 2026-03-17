/**
 * Search across categories and products (static catalog).
 * - Category match (e.g. "hoodies", "hoddies") → returns category slug for redirect
 * - Product name match (e.g. "shirt") → returns products with name containing query
 */

import {
  CATEGORY_DISPLAY_NAMES,
  CATEGORY_PRODUCTS,
} from "content/products/category-registry";
import type { StaticCatalogProduct } from "content/products/types";

/** Common typos/aliases for category names (singular/typos -> category slug) */
const CATEGORY_ALIASES: Record<string, string> = {
  hoddies: "hoodies",
  hoodie: "hoodies",
  hoody: "hoodies",
  tshirt: "t-shirts",
  "t-shirt": "t-shirts",
  tshirts: "t-shirts",
  "t-shirts": "t-shirts",
  polo: "polo-shirts",
  polos: "polo-shirts",
  jacket: "jackets",
  trouser: "trousers",
  hat: "caps-and-hats",
  hats: "caps-and-hats",
  cap: "caps-and-hats",
  caps: "caps-and-hats",
  "hi vis": "hi-vis",
  hivis: "hi-vis",
  tabard: "tabards",
  apron: "aprons",
  tunic: "tunics",
  scrub: "scrubs",
  chef: "chefs",
  womens: "womens",
  "women's": "womens",
  ppe: "ppe",
};

function normalizeQuery(q: string): string {
  return q.trim().toLowerCase().replace(/\s+/g, " ");
}

/**
 * Find category slug by search query.
 * Returns the category slug if there's a match, otherwise null.
 */
export function findCategoryByQuery(query: string): string | null {
  const q = normalizeQuery(query);
  if (!q) return null;

  // 1. Check aliases first (typos, singular forms)
  const alias = CATEGORY_ALIASES[q];
  if (alias && CATEGORY_PRODUCTS[alias]) return alias;

  // 2. Exact match on slug
  if (CATEGORY_PRODUCTS[q]) return q;

  // 3. Exact match on display name (case insensitive)
  for (const [slug, displayName] of Object.entries(CATEGORY_DISPLAY_NAMES)) {
    if (displayName.toLowerCase() === q && CATEGORY_PRODUCTS[slug]) {
      return slug;
    }
  }

  return null;
}

export type SearchResultProduct = StaticCatalogProduct & {
  categorySlug: string;
};

/**
 * Search products by name across all categories.
 * Returns products whose name contains the query (case insensitive).
 */
export function searchProductsByQuery(
  query: string
): SearchResultProduct[] {
  const q = normalizeQuery(query);
  if (!q) return [];

  const results: SearchResultProduct[] = [];

  for (const [categorySlug, products] of Object.entries(CATEGORY_PRODUCTS)) {
    for (const product of products) {
      if (product.name.toLowerCase().includes(q)) {
        results.push({ ...product, categorySlug });
      }
    }
  }

  return results;
}

/**
 * Build product href map for search results (product slug -> full URL).
 */
export function buildSearchProductHrefMap(
  products: SearchResultProduct[]
): Record<string, string> {
  const map: Record<string, string> = {};
  for (const p of products) {
    map[p.slug] = `/product/${p.categorySlug}/${p.slug}`;
  }
  return map;
}
