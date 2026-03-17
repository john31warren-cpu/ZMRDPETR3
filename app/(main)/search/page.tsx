import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import {
  buildSearchProductHrefMap,
  findCategoryByQuery,
  searchProductsByQuery,
} from "lib/search";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Search",
  description: "Search for products and categories.",
};

export default async function SearchPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = props.searchParams
    ? await props.searchParams
    : {};
  const { q: searchValue } = resolvedSearchParams as { [key: string]: string };
  const query = typeof searchValue === "string" ? searchValue.trim() : "";

  // Empty search – show empty state
  if (!query) {
    return (
      <div className="min-h-[40vh] px-4 py-8">
        <p className="text-neutral-500">
          Enter a search term to find categories or products.
        </p>
      </div>
    );
  }

  // 1. Check for category match (e.g. "hoodies", "hoddies")
  const categorySlug = findCategoryByQuery(query);
  if (categorySlug) {
    redirect(`/category/${categorySlug}`);
  }

  // 2. Search products by name
  const rawProducts = searchProductsByQuery(query);
  const products = getProductsWithDisplayColors(rawProducts);
  const productHrefMap = buildSearchProductHrefMap(rawProducts);
  const resultsText = products.length === 1 ? "result" : "results";

  return (
    <div className="min-h-screen pb-8">
      <p className="mb-6">
        {products.length === 0 ? (
          <>
            No products found for{" "}
            <span className="font-bold">&quot;{query}&quot;</span>
          </>
        ) : (
          <>
            {products.length} {resultsText} for{" "}
            <span className="font-bold">&quot;{query}&quot;</span>
          </>
        )}
      </p>
      {products.length > 0 ? (
        <ProductListingWithFilters
          title={`Search: ${query}`}
          products={products}
          productHrefMap={productHrefMap}
          breadcrumbs={[{ label: "Search", href: "/search" }]}
        />
      ) : null}
    </div>
  );
}
