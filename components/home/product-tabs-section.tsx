import CategoryProductGrid from "components/category/CategoryProductGrid";
import type { StaticCatalogProduct } from "content/products/types";
import Link from "next/link";

type ProductTabsSectionProps = Readonly<{
  products: StaticCatalogProduct[];
  getProductHref: (product: StaticCatalogProduct) => string;
}>;

export function ProductTabsSection({
  products,
  getProductHref,
}: ProductTabsSectionProps) {
  return (
    <section
      className="w-full bg-white px-4 py-16 md:px-6 md:py-20"
      aria-labelledby="bestselling-workwear-heading"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="bestselling-workwear-heading"
          className="mb-8 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-4xl"
        >
          <span className="text-amber-500">Bestselling</span> Workwear
        </h2>

        {products.length > 0 ? (
          <>
            <CategoryProductGrid
              products={products}
              productBasePath=""
              getProductHref={getProductHref}
              size="large"
              showVatInfo={false}
            />
            <div className="mt-8 flex justify-center">
              <Link
                href="/category/trousers"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-50"
              >
                View more
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </>
        ) : (
          <div className="py-12 text-center text-neutral-500">
            <p>No products to display. Add products to bestselling-workwear-config.</p>
            <Link
              href="/category/trousers"
              className="mt-4 inline-block font-medium text-amber-600 hover:text-amber-700"
            >
              Browse workwear
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
