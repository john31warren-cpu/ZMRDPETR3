import Link from "next/link";
import { Navbar } from "components/layout/navbar";
import Footer from "components/layout/footer";
import { EditorBuildWizard } from "components/editor/editor-build-wizard";
import { hasPlacementForProduct } from "lib/editor/placements";

type SearchParams = Record<string, string | string[] | undefined>;

export default async function EditorBuildPage(props: {
  searchParams: Promise<SearchParams> | SearchParams;
}) {
  const params = await props.searchParams;

  const sku = typeof params.sku === "string" ? params.sku : "";
  const lineId = typeof params.lineId === "string" ? params.lineId : "";
  const productSlug = typeof params.productSlug === "string" ? params.productSlug : "";
  const color = typeof params.color === "string" ? params.color : "";
  const slot = typeof params.slot === "string" ? params.slot : "";
  const storageId = lineId || sku;

  // Load product and positions
  let product: {
    productName: string;
    sku: string;
    imageUrl: string;
    allowedPositions: string;
    allowedCustomisations?: string[];
  } | null = null;
  let positions: Array<{ code: string; name: string }> = [];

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

  const effectiveProductSlug = productSlug || "fruit-of-the-loom-premium-polo";
  const allowedPositions = product
    ? positions.filter((p) => {
        const codes = product!.allowedPositions.split(";").map((c) => c.trim());
        if (!codes.includes(p.code)) return false;
        return hasPlacementForProduct(effectiveProductSlug, p.code);
      })
    : [];

  const customisationsHref = `/editor/customisations?${new URLSearchParams(
    Object.entries(params)
      .filter(([k]) => k !== "slot")
      .map(([k, v]) => [k, typeof v === "string" ? v : ""])
  ).toString()}`;

  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Progress bar */}
      <div className="mb-8 flex items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
            ✓
          </div>
          <span className="text-sm font-medium text-neutral-900">
            Choose product to customise
          </span>
        </div>
        <div className="h-px w-12 bg-neutral-300" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-neutral-900 text-xs font-medium text-neutral-900">
            2
          </div>
          <span className="text-sm font-medium text-neutral-900">
            Assign or create customisations
          </span>
        </div>
        <div className="h-px w-12 bg-neutral-300" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-neutral-300 text-xs font-medium text-neutral-400">
            3
          </div>
          <span className="text-sm font-medium text-neutral-400">
            Proceed to checkout
          </span>
        </div>
      </div>

      <div>
        <EditorBuildWizard
          key={`${storageId}-${slot}`}
          lineIdOrSku={storageId}
          sku={sku}
          productSlug={productSlug}
          color={color}
          slot={slot}
          product={product}
          allowedPositions={allowedPositions}
        />
      </div>

      {/* Bottom navigation */}
      <div className="mt-8 border-t border-neutral-200 pt-4">
        <Link
          href={customisationsHref}
          className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
        >
          ← Cancel and return to product preview
        </Link>
      </div>
      </div>
      <Footer />
    </>
  );
}
