import { getProductBySku } from "lib/c2o/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductSkuPageClient } from "components/product/product-sku-page-client";

type Props = { params: Promise<{ sku: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { sku } = await props.params;
  const product = await getProductBySku(sku);
  if (!product) return { title: "Product" };
  return { title: product.productName };
}

export default async function ProductSkuPage(props: Props) {
  const { sku } = await props.params;
  const product = await getProductBySku(sku);
  if (!product) notFound();

  return (
    <ProductSkuPageClient
      productName={product.productName}
      sku={product.sku}
      imageUrl={product.imageUrl ?? ""}
    />
  );
}
