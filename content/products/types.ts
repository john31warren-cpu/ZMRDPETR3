/**
 * Shared static catalog product types (polo-shirts, t-shirts, etc.).
 */

export type ProductColor = {
  name: string;
  hex: string;
  /** Path under public/ (e.g. /products/.../colors/white.jpg). Shown as main image when this colour is selected; not in gallery strip. */
  image?: string;
};

export type ProductVariant = {
  size: string;
  sku: string;
};

export type StaticCatalogProduct = {
  slug: string;
  name: string;
  category?: string;
  sku: string;
  price: number;
  image: string;
  /** Optional hover image (e.g. product-only shot) for category grid. */
  imageHover?: string;
  currency: string;
  /** Main + optional extra images; first = main. Falls back to [image] if omitted. */
  images?: string[];
  /** Color swatches (circles); if missing, color block is hidden. */
  colors?: ProductColor[];
  /** Size codes for display and quantity-per-size (e.g. S, M, L, XL). */
  sizes?: string[];
  /** C2O SKU per size for future cart/order. */
  variants?: ProductVariant[];
  /** Optional tag/highlight above name (e.g. "Recycled Materials"). */
  tag?: string;
  /** Product description; rendered below image section. Plain text or HTML. */
  description?: string;
};
