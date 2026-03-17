"use client";

import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useWorkwearCart, type WorkwearCartLine } from "components/cart/workwear-cart-context";
import { toColorSlug } from "lib/editor/mockups";
import { useRouter, useSearchParams } from "next/navigation";

function getColorHex(colorName: string): string {
  const map: Record<string, string> = {
    black: "#000000",
    white: "#FFFFFF",
    navy: "#1E3A5F",
    red: "#C41E3A",
    royal: "#4169E1",
    burgundy: "#722F37",
    "bottle green": "#006A4E",
    "heather grey": "#9B9B9B",
    charcoal: "#4A4A4A",
    "dark grey": "#555555",
    yellow: "#FFD500",
    sunflower: "#E4D00A",
    orange: "#FF7F00",
    purple: "#800080",
    lime: "#BFFF00",
    "sky blue": "#87CEEB",
    "light blue": "#87CEFA",
    olive: "#556B2F",
    "french navy": "#1F2A44",
    sapphire: "#0F52BA",
    flame: "#FF4500",
    "hot pink": "#FF69B4",
    turquoise: "#40E0D0",
    "kelly green": "#4CBB17",
    indigo: "#26466D",
    denim: "#305A8D",
    stone: "#C2B79B",
  };
  const key = colorName.toLowerCase().trim();
  return map[key] ?? "#9B9B9B";
}

export function EditorProductsList() {
  const { lines } = useWorkwearCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeLineId = searchParams.get("lineId") ?? "";

  const handleSelect = (line: WorkwearCartLine) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lineId", line.id);
    params.set("sku", line.representativeSku);
    params.set("productSlug", line.productSlug);
    params.set("color", toColorSlug(line.colorName));
    router.push(`/editor/customisations?${params.toString()}`);
  };

  if (lines.length === 0) {
    return (
      <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-6 text-center">
        <p className="text-sm text-neutral-500">
          No workwear products yet. Add items to your cart first.
        </p>
        <Link
          href="/"
          className="mt-3 inline-block text-sm font-medium text-teal-600 hover:text-teal-700"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div
      data-tour="products"
      className="mt-3 flex flex-wrap gap-2"
    >
      {lines.map((line) => {
        const isActive = line.id === activeLineId;
        const totalQty = Object.values(line.sizeBreakdown).reduce((a, b) => a + b, 0);
        const breakdown =
          Object.entries(line.sizeBreakdown)
            .filter(([, q]) => q > 0)
            .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
            .map(([s, q]) => `${s}×${q}`)
            .join(", ") || "";
        const qtyLabel = breakdown.length > 12 ? String(totalQty) : breakdown || String(totalQty);
        return (
          <button
            key={line.id}
            type="button"
            onClick={() => handleSelect(line)}
            className={`flex flex-col items-center gap-1 rounded-lg p-1.5 transition-colors hover:bg-neutral-50 ${
              isActive
                ? "ring-2 ring-teal-600 ring-offset-2"
                : "hover:ring-1 hover:ring-neutral-300"
            }`}
            aria-label={`Select ${line.productName} ${line.colorName} (${totalQty} pcs)`}
            aria-pressed={isActive}
          >
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
              {line.image ? (
                <img
                  src={line.image}
                  alt=""
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-[10px] text-neutral-400">—</span>
              )}
              {isActive && (
                <CheckCircleIcon className="absolute right-0.5 top-0.5 h-3.5 w-3.5 text-teal-600" />
              )}
              <span
                className="absolute bottom-0.5 left-0.5 rounded bg-neutral-800 px-1 py-0.5 text-[9px] font-medium text-white"
                title={breakdown}
              >
                {qtyLabel}
              </span>
            </div>
            <div
              className="h-4 w-4 shrink-0 rounded-full border border-neutral-300"
              style={{ backgroundColor: getColorHex(line.colorName) }}
              title={line.colorName}
            />
          </button>
        );
      })}
    </div>
  );
}
