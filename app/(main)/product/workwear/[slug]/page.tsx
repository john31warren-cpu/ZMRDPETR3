import Footer from "components/layout/footer";
import ProductDetailTemplate from "components/product/product-detail-template";
import { getWorkwearProductBySlug } from "content/products/workwear/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getWorkwearProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description
      ? `${product.name} – ${product.description.slice(0, 155)}…`
      : `${product.name} – customise your design.`,
  };
}

export default async function ProductWorkwearSlugPage(props: Props) {
  const { slug } = await props.params;
  const product = getWorkwearProductBySlug(slug);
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
