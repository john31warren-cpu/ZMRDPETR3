import { Navbar } from "components/layout/navbar";
import Footer from "components/layout/footer";
import { CustomisationsContent } from "components/editor/customisations-content";

type SearchParams = Record<string, string | string[] | undefined>;

function buildEditorHref(
  p: SearchParams,
  slot: number
): string {
  const qp = new URLSearchParams();
  const keys = ["sku", "productSlug", "color", "type", "lineId"] as const;
  for (const key of keys) {
    const v = p[key];
    if (typeof v === "string" && v.trim().length > 0) {
      qp.set(key, v);
    }
  }
  qp.set("slot", String(slot));
  return `/editor/build?${qp.toString()}`;
}

export default async function EditorCustomisationsPage(props: {
  searchParams: Promise<SearchParams> | SearchParams;
}) {
  const params = await props.searchParams;

  const sku = typeof params.sku === "string" ? params.sku : "";
  const productSlug =
    typeof params.productSlug === "string" ? params.productSlug : "";
  const color = typeof params.color === "string" ? params.color : "";

  // Load product and positions for detail view
  let product: {
    productName: string;
    sku: string;
    imageUrl: string;
    allowedPositions: string;
  } | null = null;
  let positions: Array<{
    code: string;
    name: string;
    maxPrintWidthCm?: number;
    maxEmbroideryWidthCm?: number;
  }> = [];

  if (sku) {
    try {
      const productRes = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/products?sku=${encodeURIComponent(sku)}`,
        { cache: "no-store" }
      );
      if (productRes.ok) {
        product = await productRes.json();
      }
    } catch {
      // ignore
    }
  }

  try {
    const positionsRes = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/positions`,
      { cache: "no-store" }
    );
    if (positionsRes.ok) {
      positions = await positionsRes.json();
    }
  } catch {
    // ignore
  }

  const slotHrefs: [string, string, string, string, string, string] = [
    buildEditorHref(params, 1),
    buildEditorHref(params, 2),
    buildEditorHref(params, 3),
    buildEditorHref(params, 4),
    buildEditorHref(params, 5),
    buildEditorHref(params, 6),
  ];

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <CustomisationsContent
          product={product}
          positions={positions}
          slotHrefs={slotHrefs}
          sku={sku}
          productSlug={productSlug}
          color={color}
        />
      </div>
      <Footer />
    </>
  );
}
