"use client";

import { useState } from "react";

type ProductImageGalleryProps = {
  /** Gallery strip and fallback for main image. Only these appear in the thumbnail strip (no per-colour images). */
  images: string[];
  alt: string;
  /** When set (e.g. selected colour’s image), shown as the main large image. Overrides gallery selection. */
  mainImageUrl?: string | null;
  /** Called when a gallery thumbnail is clicked. Use to reset color selection. */
  onGalleryImageClick?: () => void;
};

export default function ProductImageGallery({
  images,
  alt,
  mainImageUrl,
  onGalleryImageClick,
}: ProductImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const mainImage =
    mainImageUrl ?? images[selectedIndex] ?? images[0];

  return (
    <div className="flex flex-col gap-3 md:flex-row">
      <div className="order-1 flex-1 md:order-2">
        <div className="relative aspect-square overflow-hidden bg-neutral-50">
          <img
            src={mainImage}
            alt={alt}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
      {images.length > 1 ? (
        <div className="order-2 md:order-1 md:mr-2 md:flex-none md:max-h-[28rem] md:overflow-y-auto">
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-x-hidden md:pb-0">
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => {
                  onGalleryImageClick?.();
                  setSelectedIndex(i);
                }}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded border-2 bg-neutral-100 ${
                  i === selectedIndex
                    ? "border-neutral-900"
                    : "border-transparent"
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
