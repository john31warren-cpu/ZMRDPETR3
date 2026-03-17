import { LoadTemplateClient } from "components/editor/load-template-client";
import Footer from "components/layout/footer";
import { Navbar } from "components/layout/navbar";

type Props = {
  params: Promise<{ templateId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoadTemplatePage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const templateId = params.templateId;
  const sku = typeof searchParams.sku === "string" ? searchParams.sku : "";
  const productSlug =
    typeof searchParams.productSlug === "string" ? searchParams.productSlug : "";
  const color = typeof searchParams.color === "string" ? searchParams.color : "";

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <LoadTemplateClient
          templateId={templateId}
          sku={sku}
          productSlug={productSlug}
          color={color}
        />
      </main>
      <Footer />
    </>
  );
}
