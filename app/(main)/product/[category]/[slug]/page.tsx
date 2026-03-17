import Footer from "components/layout/footer";
import ProductDetailTemplate from "components/product/product-detail-template";
import { CATEGORY_GETTERS } from "content/products/category-registry";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ category: string; slug: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { category, slug } = await props.params;
  const getter = CATEGORY_GETTERS[category];
  if (!getter) return { title: "Product" };
  const product = getter(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description
      ? `${product.name} – ${product.description.slice(0, 155)}…`
      : `${product.name} – customise your design.`,
  };
}

export default async function ProductCategorySlugPage(props: Props) {
  const { category, slug } = await props.params;
  const getter = CATEGORY_GETTERS[category];
  if (!getter) notFound();
  const product = getter(slug);
  if (!product) notFound();

  return (
    <>
      <ProductDetailTemplate
        product={product}
      />
      <Footer />
    </>
  );
}
