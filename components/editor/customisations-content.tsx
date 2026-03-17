"use client";

import { useWorkwearCart } from "components/cart/workwear-cart-context";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { toColorSlug } from "lib/editor/mockups";
import { EditorProductsList } from "components/editor/editor-products-list";
import { CustomisationsProductGate } from "components/editor/customisations-product-gate";
import {
  CustomisationsTour,
  resetCustomisationsTour,
  shouldShowCustomisationsTour,
} from "components/editor/customisations-tour";
import { CustomisationsOrderTable } from "components/editor/customisations-order-table";
import { XMarkIcon, InformationCircleIcon } from "@heroicons/react/24/outline";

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

type CustomisationsContentProps = {
  product: Product;
  positions: Position[];
  slotHrefs: [string, string, string, string, string, string];
  sku: string;
  productSlug: string;
  color: string;
};

/**
 * Renders unified empty state when cart is empty, otherwise the full two-column layout.
 */
export function CustomisationsContent({
  product,
  positions,
  slotHrefs,
  sku,
  productSlug,
  color,
}: CustomisationsContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lines, hydrated } = useWorkwearCart();
  const [showTour, setShowTour] = useState(false);
  const [showAddMoreBanner, setShowAddMoreBanner] = useState(false);
  const [productsBySku, setProductsBySku] = useState<
    Record<string, { allowedCustomisations: string[] }>
  >({});

  const lineId = searchParams.get("lineId")?.trim() ?? "";

  const fetchProducts = useCallback(async () => {
    const skus = [...new Set(lines.map((l) => l.representativeSku).filter(Boolean))];
    const map: Record<string, { allowedCustomisations: string[] }> = {};
    for (const skuItem of skus) {
      try {
        const res = await fetch(`/api/products?sku=${encodeURIComponent(skuItem)}`);
        if (res.ok) {
          const data = await res.json();
          map[skuItem] = {
            allowedCustomisations: data.allowedCustomisations ?? [],
          };
        }
      } catch {
        // ignore
      }
    }
    setProductsBySku(map);
  }, [lines]);

  useEffect(() => {
    if (!hydrated || lines.length === 0) return;
    fetchProducts();
  }, [hydrated, lines, fetchProducts]);

  useEffect(() => {
    if (!hydrated || lines.length === 0) return;
    if (!shouldShowCustomisationsTour()) return;
    setShowTour(true);
  }, [hydrated, lines.length]);

  // Show "add more logos" tip after Save & Preview redirect
  useEffect(() => {
    if (searchParams.get("addMoreTip") !== "1") return;
    setShowAddMoreBanner(true);
    const params = new URLSearchParams(searchParams.toString());
    params.delete("addMoreTip");
    router.replace(params.toString() ? `/editor/customisations?${params.toString()}` : "/editor/customisations");
    toast.success("Design saved!", {
      description:
        "To add more logos in other places: (1) Click an empty slot (+1 through +6) or '+ Add more customisations' to reveal more slots, (2) Upload your logo and select the print position, (3) Click Save & Preview for each additional design.",
      duration: 10000,
    });
  }, [searchParams, router]);

  useEffect(() => {
    if (!hydrated || lines.length === 0) return;
    if (lineId && lines.some((l) => l.id === lineId)) return;
    const first = lines[0];
    if (!first) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("lineId", first.id);
    params.set("sku", first.representativeSku);
    params.set("productSlug", first.productSlug);
    params.set("color", toColorSlug(first.colorName));
    router.replace(`/editor/customisations?${params.toString()}`);
  }, [hydrated, lines, lineId, router, searchParams]);

  const startTour = () => {
    resetCustomisationsTour();
    setShowTour(true);
  };

  return (
    <>
      {/* Progress bar */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-medium text-white">
            ✓
          </div>
          <span className="text-sm font-medium text-neutral-900">
            Choose product to customise
          </span>
        </div>
        <div className="hidden h-px w-8 bg-neutral-300 sm:block" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-neutral-900 bg-neutral-900 text-xs font-medium text-white">
            2
          </div>
          <span className="text-sm font-medium text-neutral-900">
            Assign or create customisations
          </span>
        </div>
        <div className="hidden h-px w-8 bg-neutral-300 sm:block" />
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-neutral-300 text-xs font-medium text-neutral-400">
            3
          </div>
          <span className="text-sm font-medium text-neutral-400">
            Proceed to checkout
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
        <CustomisationsProductGate
          slot="left"
          product={product}
          positions={positions}
          slotHrefs={slotHrefs}
          sku={sku}
          productSlug={productSlug}
          color={color}
        />

        <div className="flex flex-col gap-6">
          {showAddMoreBanner && (
            <div className="flex items-start gap-3 rounded-lg border border-teal-200 bg-teal-50 p-4">
              <InformationCircleIcon className="h-5 w-5 shrink-0 text-teal-600" />
              <div className="flex-1 text-sm">
                <p className="font-medium text-teal-900">Design saved!</p>
                <p className="mt-1 text-teal-800">
                  To add more logos in other places: (1) Click an empty slot (+1 through +6) or '+ Add more customisations' to reveal more slots, (2) Upload your logo and select the print position, (3) Click Save & Preview for each additional design.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddMoreBanner(false)}
                className="shrink-0 rounded p-1 text-teal-600 hover:bg-teal-100 hover:text-teal-800"
                aria-label="Dismiss"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          )}
          <div>
            <h2 className="text-base font-semibold text-neutral-900">
              Assign or create customisations
            </h2>
            <button
              type="button"
              onClick={startTour}
              className="mt-1 block text-sm font-medium text-teal-600 hover:text-teal-700"
            >
              How do I use the customiser?
            </button>
            <EditorProductsList />
          </div>

          <CustomisationsProductGate
            slot="right"
            product={product}
            positions={positions}
            slotHrefs={slotHrefs}
            sku={sku}
            productSlug={productSlug}
            color={color}
          />
        </div>
      </div>

      <CustomisationsOrderTable
        positions={positions}
        productsBySku={productsBySku}
        createLabelHref={
          lines[0]
            ? `/editor/build?sku=${encodeURIComponent(lines[0].representativeSku)}&productSlug=${encodeURIComponent(lines[0].productSlug)}&color=${encodeURIComponent(toColorSlug(lines[0].colorName))}&lineId=${encodeURIComponent(lines[0].id)}&slot=1`
            : undefined
        }
      />

      <CustomisationsTour
        visible={showTour}
        onComplete={() => setShowTour(false)}
      />
    </>
  );
}
