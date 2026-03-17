/**
 * Shop by category – all categories for the homepage section.
 * Uses CATEGORY_DISPLAY_NAMES and first product image from each category.
 */
import {
  CATEGORY_DISPLAY_NAMES,
  CATEGORY_PRODUCTS,
} from "content/products/category-registry";

export type ShopByCategoryItem = {
  slug: string;
  label: string;
  imageSrc?: string;
};

/** Prefer first non-white color image for display; fallback to main image. */
function getDisplayImage(product: { image: string; colors?: { name: string; image?: string }[] }): string {
  const colors = product.colors ?? [];
  if (colors.length === 0) return product.image;
  const nonWhite = colors.find(
    (c) =>
      c.image &&
      !/^white$/i.test(c.name.trim()) &&
      !/^off\s*white$/i.test(c.name.trim())
  );
  return nonWhite?.image ?? product.image;
}

export const SHOP_BY_CATEGORY: ShopByCategoryItem[] = Object.entries(
  CATEGORY_DISPLAY_NAMES
).map(([slug, label]) => {
  const products = CATEGORY_PRODUCTS[slug] ?? [];
  const firstProduct = products[0];
  const imageSrc = firstProduct
    ? getDisplayImage(firstProduct)
    : undefined;
  return { slug, label, imageSrc };
});
