import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import {
  CATEGORIES_USE_MAIN_IMAGE_FOR_GRID,
  CATEGORY_DISPLAY_NAMES,
  CATEGORY_PRODUCTS,
} from "content/products/category-registry";
import type { Metadata } from "next";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { category } = await props.params;
  const displayName = CATEGORY_DISPLAY_NAMES[category];
  if (!displayName) return { title: "Category" };
  return {
    title: displayName,
    description: `Browse ${displayName.toLowerCase()} for customisation.`,
  };
}

export default async function CategoryPage(props: Props) {
  const { category } = await props.params;
  const rawProducts = CATEGORY_PRODUCTS[category];
  const displayName = CATEGORY_DISPLAY_NAMES[category];
  if (!rawProducts || !displayName) notFound();

  const products = getProductsWithDisplayColors(rawProducts);
  const productHrefMap: Record<string, string> = Object.fromEntries(
    products.map((p) => [p.slug, `/product/${category}/${p.slug}`])
  );

  return (
    <>
      <ProductListingWithFilters
        title={displayName}
        products={products}
        productHrefMap={productHrefMap}
        breadcrumbs={[{ label: displayName }]}
        useMainImageForGrid={CATEGORIES_USE_MAIN_IMAGE_FOR_GRID.has(category)}
      />
      <Footer />
    </>
  );
}
