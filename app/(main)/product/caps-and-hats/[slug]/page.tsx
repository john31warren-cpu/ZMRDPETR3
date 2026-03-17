import Footer from "components/layout/footer";
import ProductDetailTemplate from "components/product/product-detail-template";
import { getCapsAndHatsProductBySlug } from "content/products/caps-and-hats/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getCapsAndHatsProductBySlug(slug);
  if (!product) return { title: "Product" };
  return {
    title: product.name,
    description: product.description
      ? `${product.name} – ${product.description.slice(0, 155)}…`
      : `${product.name} – customise your design.`,
  };
}

export default async function ProductCapsAndHatsSlugPage(props: Props) {
  const { slug } = await props.params;
  const product = getCapsAndHatsProductBySlug(slug);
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
