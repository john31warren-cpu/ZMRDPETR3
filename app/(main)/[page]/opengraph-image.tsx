import OpengraphImage from "components/opengraph-image";
import { getPage } from "lib/shopify";
import { notFound } from "next/navigation";

export default async function Image({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageData = await getPage(page);
  if (!pageData) notFound();
  const title = pageData.seo?.title || pageData.title;

  return await OpengraphImage({ title });
}
