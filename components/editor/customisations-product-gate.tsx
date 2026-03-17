"use client";

import { useWorkwearCart } from "components/cart/workwear-cart-context";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { EditorCustomisationSlots } from "components/editor/editor-customisation-slots";
import { EditorProductPreview } from "components/editor/editor-product-preview";
import { ProceedToCheckoutButton } from "components/editor/proceed-to-checkout-button";

type Product = {
  productName: string;
  sku: string;
  imageUrl: string;
  allowedPositions: string;
} | null;

type Position = {
  code: string;
  name: string;
  maxPrintWidthCm?: number;
  maxEmbroideryWidthCm?: number;
};

type CustomisationsProductGateProps = {
  slot: "left" | "right";
  product: Product;
  positions: Position[];
  slotHrefs: [string, string, string, string, string, string];
  sku: string;
  productSlug: string;
  color: string;
};

/**
 * Gates mockup, product detail and slots behind cart state.
 * Shows content only when the selected product (lineId from URL) is in the cart.
 * Cleans URL when lineId in URL but product was removed from cart.
 */
export function CustomisationsProductGate({
  slot,
  product,
  positions,
  slotHrefs,
  sku,
  productSlug,
  color,
}: CustomisationsProductGateProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lines, hydrated } = useWorkwearCart();

  const lineId = searchParams.get("lineId")?.trim() ?? "";
  const storageId = lineId || sku;
  const productInCart =
    hydrated && lineId && lines.some((l) => l.id === lineId);
  const orphanLineId = hydrated && lineId && !lines.some((l) => l.id === lineId);

  useEffect(() => {
    if (orphanLineId) {
      router.replace("/editor/customisations");
    }
  }, [orphanLineId, router]);

  const showContent = productInCart;
  const [slotsExpanded, setSlotsExpanded] = useState(false);

  if (slot === "left") {
    const activeLine = lines.find((l) => l.id === lineId);
    const sizeColourQty = activeLine
      ? (() => {
          const sizes = Object.entries(activeLine.sizeBreakdown)
            .filter(([, q]) => q > 0)
            .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
            .map(([s]) => s)
            .join(", ");
          const totalQty = Object.values(activeLine.sizeBreakdown).reduce(
            (a, b) => a + b,
            0
          );
          return `Size: ${sizes || "—"} Colour: ${activeLine.colorName} Qty: ${totalQty} Blank`;
        })()
      : "";

    return (
      <div className="flex flex-col">
        {showContent ? (
          <div
            data-tour="product-preview"
            className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <p className="mb-1 text-sm font-medium text-neutral-900">
              {(product?.productName ?? productSlug) || "Custom workwear"}
            </p>
            {sizeColourQty && (
              <p className="mb-4 text-sm text-neutral-600">{sizeColourQty}</p>
            )}
            <EditorProductPreview
              lineIdOrSku={storageId}
              productSlug={productSlug}
              color={color}
              positions={positions}
            />
            <p className="mt-4 text-xs text-neutral-500">
              This image is a representation of how your customisation will look
              and be placed on the product. Please note it is a standardised
              product template and therefore may differ slightly from your final
              order.
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-12 text-center">
            <p className="text-sm text-neutral-500">
              Select a product to preview
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              Browse products
            </Link>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {showContent && (
        <>
          <div className="border-t border-neutral-200 pt-6">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">
              Customisation slots
            </h3>
            <div data-tour="slots" className="flex flex-col">
              <EditorCustomisationSlots
                lineIdOrSku={storageId}
                sku={product?.sku ?? sku}
                productSlug={productSlug}
                color={color}
                positions={positions}
                slotHrefs={slotHrefs}
                expanded={slotsExpanded}
                onExpand={() => setSlotsExpanded(true)}
              />
              {!slotsExpanded && (
                <button
                  type="button"
                  onClick={() => setSlotsExpanded(true)}
                  className="mt-2 inline-block text-left text-sm font-medium text-teal-600 hover:text-teal-700"
                >
                  + Add more customisations
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-neutral-200 pt-4 md:flex-row md:items-center md:justify-between">
            <div data-tour="checkout">
              <ProceedToCheckoutButton />
            </div>
            <Link
              href="/"
              data-tour="continue-shopping"
              className="text-sm font-medium text-neutral-700 hover:text-neutral-900"
            >
              Or continue shopping
            </Link>
          </div>
        </>
      )}
    </>
  );
}
