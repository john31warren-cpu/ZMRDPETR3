"use client";

import { useWorkwearCart } from "components/cart/workwear-cart-context";

function formatQtyBreakdown(sizeBreakdown: Record<string, number>): string {
  const entries = Object.entries(sizeBreakdown)
    .filter(([, q]) => q > 0)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
  return entries.map(([s, q]) => `${s}×${q}`).join(", ") || "—";
}

type EditorProductDetailInfoProps = {
  sku: string;
  productSlug: string;
  color: string;
  /** When provided, selects the exact cart line. Otherwise falls back to sku+productSlug+color (legacy URLs). */
  lineId?: string;
};

export function EditorProductDetailInfo({
  sku,
  productSlug,
  color,
  lineId,
}: EditorProductDetailInfoProps) {
  const { lines } = useWorkwearCart();

  const matchingLine = lineId
    ? lines.find((l) => l.id === lineId)
    : (() => {
        const colorNorm = color.replaceAll("_", " ").toLowerCase().trim();
        return lines.find(
          (l) =>
            l.representativeSku === sku &&
            l.productSlug === productSlug &&
            l.colorName.toLowerCase().replaceAll(/\s+/g, " ").trim() === colorNorm
        );
      })();

  return (
    <div className="flex flex-1 flex-col gap-1 text-sm text-neutral-700">
      {sku && (
        <p>
          <span className="font-medium">SKU:</span> {sku}
        </p>
      )}
      {color && (
        <p>
          <span className="font-medium">Colour:</span>{" "}
          {color.replaceAll("_", " ")}
        </p>
      )}
      <p>
        <span className="font-medium">Qty:</span>{" "}
        {matchingLine
          ? formatQtyBreakdown(matchingLine.sizeBreakdown)
          : "—"}
      </p>
    </div>
  );
}
