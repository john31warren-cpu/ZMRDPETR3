"use client";

import { useWorkwearCart } from "components/cart/workwear-cart-context";

type EditorProductImageProps = {
  sku: string;
  productSlug: string;
  color: string;
  productImageUrl?: string | null;
  className?: string;
};

export function EditorProductImage({
  sku,
  productSlug,
  color,
  productImageUrl,
  className = "h-28 w-28",
}: EditorProductImageProps) {
  const { lines } = useWorkwearCart();

  const colorNorm = color.replaceAll("_", " ").toLowerCase().trim();
  const matchingLine = lines.find(
    (l) =>
      l.representativeSku === sku &&
      l.productSlug === productSlug &&
      l.colorName.toLowerCase().replaceAll(/\s+/g, " ").trim() === colorNorm
  );
  const cartImage = matchingLine?.image;

  const imageSrc = cartImage ?? productImageUrl;

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-md border border-neutral-200 bg-neutral-50 ${className}`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt=""
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xs text-neutral-500">
          Product
        </div>
      )}
    </div>
  );
}
