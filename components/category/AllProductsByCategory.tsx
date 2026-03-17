"use client";

import { useState } from "react";
import CategoryProductGrid from "components/category/CategoryProductGrid";
import { CATEGORIES_USE_MAIN_IMAGE_FOR_GRID } from "content/products/category-registry";
import type { StaticCatalogProduct } from "content/products/types";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

export type CategoryWithProducts = {
  slug: string;
  displayName: string;
  products: StaticCatalogProduct[];
};

type AllProductsByCategoryProps = Readonly<{
  categories: CategoryWithProducts[];
  productHrefMap: Record<string, string>;
}>;

export function AllProductsByCategory({
  categories,
  productHrefMap,
}: AllProductsByCategoryProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    categories.length > 0 ? categories[0]!.slug : null
  );

  const toggle = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="space-y-2">
      {categories.map(({ slug, displayName, products }) => {
        const isExpanded = expandedSlug === slug;
        return (
          <section
            key={slug}
            className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => toggle(slug)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-inset"
              aria-expanded={isExpanded}
              aria-controls={`category-content-${slug}`}
              id={`category-header-${slug}`}
            >
              <span className="flex items-center gap-2">
                {isExpanded ? (
                  <ChevronDownIcon className="h-5 w-5 shrink-0 text-neutral-500" />
                ) : (
                  <ChevronRightIcon className="h-5 w-5 shrink-0 text-neutral-500" />
                )}
                <span className="font-semibold text-neutral-900">{displayName}</span>
                <span className="text-sm font-medium text-neutral-500">
                  ({products.length})
                </span>
              </span>
            </button>
            <section
              id={`category-content-${slug}`}
              aria-labelledby={`category-header-${slug}`}
              className={isExpanded ? "border-t border-neutral-200 px-6 py-6" : "hidden"}
            >
              <CategoryProductGrid
                products={products}
                productBasePath=""
                getProductHref={(p) => productHrefMap[p.slug] ?? "#"}
                showVatInfo={false}
                useMainImageForGrid={CATEGORIES_USE_MAIN_IMAGE_FOR_GRID.has(slug)}
              />
            </section>
          </section>
        );
      })}
    </div>
  );
}
