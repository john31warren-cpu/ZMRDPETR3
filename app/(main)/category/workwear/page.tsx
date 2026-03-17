import { ProductListingWithFilters } from "components/category/ProductListingWithFilters";
import Footer from "components/layout/footer";
import { workwearProducts } from "content/products/workwear/products";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

export const metadata = {
  title: "Workwear",
  description: "Browse workwear for customisation.",
};

export default function WorkwearPage() {
  const products = getProductsWithDisplayColors(workwearProducts);
  return (
    <>
      <ProductListingWithFilters
        title="Workwear"
        products={products}
        productHrefMap={Object.fromEntries(products.map((p) => [p.slug, `/product/workwear/${p.slug}`]))}
        breadcrumbs={[{ label: "Workwear" }]}
      />
      <Footer />
    </>
  );
}
