/**
 * Mapování slugů editoru na slugy v katalogu (content/products/*).
 *
 * Editor a mockupy používají někdy zkrácený slug (např. fruit-of-the-loom-premium-polo),
 * zatímco katalog má plný název (fruit-of-the-loom-premium-100-cotton-pique-polo).
 *
 * products/products-and-urls.csv je zdroj pravdy pro slugy v products/ složce.
 * Slug v editoru musí odpovídat: products/{category}/{slug}/ a záznamu v content/products/*.
 *
 * Pro produkty se shodným slugem všude není potřeba záznam.
 */

/** Editor slug → katalog slug (content/products) */
export const EDITOR_TO_CATALOG_SLUG: Record<string, string> = {
  "fruit-of-the-loom-premium-polo":
    "fruit-of-the-loom-premium-100-cotton-pique-polo",
};

/** Katalog slug → editor slug (pro reverzní lookup) */
export const CATALOG_TO_EDITOR_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(EDITOR_TO_CATALOG_SLUG).map(([a, b]) => [b, a])
);

/**
 * Vrátí slug pro katalog (content/products) z editor slug.
 * Pokud není mapování, vrací vstupní slug.
 */
export function toCatalogSlug(editorSlug: string): string {
  return EDITOR_TO_CATALOG_SLUG[editorSlug] ?? editorSlug;
}

/**
 * Vrátí slug pro editor z katalog slug.
 * Pokud není mapování, vrací vstupní slug.
 */
export function toEditorSlug(catalogSlug: string): string {
  return CATALOG_TO_EDITOR_SLUG[catalogSlug] ?? catalogSlug;
}
