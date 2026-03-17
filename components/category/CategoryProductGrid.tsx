import type { StaticCatalogProduct } from "content/products/types";
import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { ProductColorSwatches } from "components/product/product-color-swatches";
import { exToIncVat } from "lib/pricing/vat";

/** Dark/neutral hex values to avoid for grid display – prefer colourful images. */
const DARK_HEX = new Set([
  "#000000",
  "#1a1a1a",
  "#2a2a2a",
  "#333333",
  "#36454f",
  "#4a4a4a",
  "#1e3a5f",
  "#1e3a8a",
]);

function isDarkOrNeutral(c: { name: string; hex: string }): boolean {
  const hex = c.hex.toLowerCase().replace(/^#/, "");
  if (DARK_HEX.has(c.hex.toLowerCase())) return true;
  if (/^black|^charcoal|^navy|^dark\s|^grey|^gray$/i.test(c.name.trim()))
    return true;
  const r = Number.parseInt(hex.slice(0, 2), 16);
  const g = Number.parseInt(hex.slice(2, 4), 16);
  const b = Number.parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.25;
}

/** Prefer first colourful (non-white, non-black) color image for grid display. When useMainImageForGrid, always use product.image (main.jpg). */
function getDisplayImage(
  product: StaticCatalogProduct,
  useMainImageForGrid: boolean
): string {
  if (useMainImageForGrid) return product.image;
  const colors = product.colors ?? [];
  if (colors.length === 0) return product.image;
  const isWhite = (c: { name: string; hex: string }) =>
    c.hex === "#FFFFFF" ||
    /^white$/i.test(c.name.trim()) ||
    /^off\s*white$/i.test(c.name.trim());
  const colourful = colors.find(
    (c) => c.image && !isWhite(c) && !isDarkOrNeutral(c)
  );
  const nonWhite = colors.find((c) => c.image && !isWhite(c));
  return colourful?.image ?? nonWhite?.image ?? product.image;
}

type CategoryProductGridProps = Readonly<{
  products: StaticCatalogProduct[];
  productBasePath: string;
  /** When provided, overrides productBasePath + slug for each product's link. */
  getProductHref?: (product: StaticCatalogProduct) => string;
  /** Use "large" for bigger product images (e.g. homepage Bestselling section). */
  size?: "default" | "large";
  /** Show EX VAT / INC VAT under price. Default true for product detail; use false for listing grids. */
  showVatInfo?: boolean;
  /** When true, use product.image (main.jpg) instead of first colourful color. Use for categories where mockups are shared across products (e.g. hoodies). */
  useMainImageForGrid?: boolean;
}>;

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export default function CategoryProductGrid({
  products,
  productBasePath,
  getProductHref,
  size = "default",
  showVatInfo = true,
  useMainImageForGrid = false,
}: CategoryProductGridProps) {
  if (products.length === 0) {
    return <p className="text-neutral-500">No products found.</p>;
  }

  const gridClass =
    size === "large"
      ? "grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-5"
      : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5";

  return (
    <ul className={gridClass}>
      {products.map((product) => (
        <li key={product.slug}>
          <Link
            href={getProductHref ? getProductHref(product) : `${productBasePath}/${product.slug}`}
            prefetch={true}
            className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all hover:shadow-lg"
          >
            <div
              className={`relative overflow-hidden bg-neutral-50 ${
                size === "large" ? "aspect-[4/5]" : "aspect-square"
              }`}
            >
              {product.imageHover ? (
                <>
                  <img
                    src={getDisplayImage(product, useMainImageForGrid)}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ease-out group-hover:opacity-0"
                  />
                  <img
                    src={product.imageHover}
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
                  />
                </>
              ) : (
                <img
                  src={getDisplayImage(product, useMainImageForGrid)}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              )}
              {product.tag ? (
                <span className="absolute left-2 top-2 rounded bg-amber-500 px-2 py-0.5 text-xs font-semibold text-neutral-900">
                  {product.tag}
                </span>
              ) : null}
            </div>
            <div className="flex flex-1 flex-col gap-1 p-4">
              <div className="flex items-center gap-1 text-amber-500" aria-hidden>
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1 text-xs text-neutral-500">(5)</span>
              </div>
              <span className="line-clamp-2 text-sm font-semibold text-neutral-900">
                {product.name}
              </span>
              {product.category ? (
                <span className="text-xs text-neutral-500">
                  {product.category}
                </span>
              ) : null}
              {product.colors && product.colors.length > 0 ? (
                <div className="pt-1.5">
                  <ProductColorSwatches colors={product.colors} size="compact" />
                </div>
              ) : null}
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-bold text-neutral-900">
                      {formatPrice(product.price, product.currency)}
                    </span>
                    {showVatInfo && (
                      <span className="text-xs font-normal text-neutral-500">EX VAT</span>
                    )}
                  </div>
                  {showVatInfo && (
                    <span className="text-xs text-neutral-500">
                      {formatPrice(exToIncVat(product.price), product.currency)} INC VAT
                    </span>
                  )}
                </div>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors group-hover:border-amber-400 group-hover:bg-amber-50 group-hover:text-amber-600"
                  aria-hidden
                >
                  <ShoppingBagIcon className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
