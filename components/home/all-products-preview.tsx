"use client";

import { useState } from "react";
import Link from "next/link";
import CategoryProductGrid from "components/category/CategoryProductGrid";
import type { StaticCatalogProduct } from "content/products/types";

/** ~2 rows: xl=5/row→10, lg=4/row→8, sm=2/row→4, default=1/row→2 */
const INITIAL_COUNT = 10;
const LOAD_MORE_COUNT = 10;

type AllProductsPreviewProps = Readonly<{
  products: StaticCatalogProduct[];
  productHrefMap: Record<string, string>;
}>;

export function AllProductsPreview({
  products,
  productHrefMap,
}: AllProductsPreviewProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;
  const totalRemaining = products.length - visibleCount;

  const loadMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + LOAD_MORE_COUNT, products.length)
    );
  };

  if (products.length === 0) return null;

  return (
    <section
      className="w-full bg-neutral-50 px-4 py-12 md:px-6 md:py-16"
      aria-labelledby="all-products-preview-heading"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="mb-6 flex flex-col items-center gap-4">
          <h2
            id="all-products-preview-heading"
            className="text-center text-2xl font-bold uppercase tracking-wide text-neutral-900 md:text-4xl"
          >
            <span className="text-amber-500">All</span> Products
          </h2>
          <Link
            href="/all-products"
            className="text-sm font-medium text-amber-600 underline decoration-amber-400/50 underline-offset-2 transition-colors hover:text-amber-700 hover:decoration-amber-500"
          >
            View full collection →
          </Link>
        </div>

        <CategoryProductGrid
          products={visibleProducts}
          productBasePath=""
          getProductHref={(p) => productHrefMap[p.slug] ?? "#"}
          showVatInfo={false}
        />

        <div className="mt-8 flex justify-center">
          {hasMore ? (
            <button
              type="button"
              onClick={loadMore}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-amber-500 bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-amber-600 transition-colors hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              Load more
              <span className="text-amber-500/80">
                (+{Math.min(LOAD_MORE_COUNT, totalRemaining)} more)
              </span>
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          ) : (
            <Link
              href="/all-products"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              View all products
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
