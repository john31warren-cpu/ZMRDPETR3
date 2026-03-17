"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
import {
  getMockupImagePath,
  toColorSlug,
  type MockupView,
} from "lib/editor/mockups";
import { getMockupPlacement } from "lib/editor/placements";
import { useState } from "react";

const VIEW_ORDER: MockupView[] = ["front", "back", "left", "right"];

type DesignInTemplate = {
  slot: number;
  position_code: string;
  customisation_type: string;
  previewUrl?: string | null;
  widthCm?: number;
};

type TemplateMockupPreviewProps = {
  productSlug: string;
  colorName: string;
  designs: DesignInTemplate[];
};

export function TemplateMockupPreview({
  productSlug,
  colorName,
  designs,
}: TemplateMockupPreviewProps) {
  const [view, setView] = useState<MockupView>("front");
  const slug = productSlug || "fruit-of-the-loom-premium-polo";
  const colorSlug = toColorSlug(colorName);

  const designsForView = designs
    .map((d) => {
      const placement = getMockupPlacement(slug, view, d.position_code);
      if (!placement || !d.previewUrl) return null;
      const widthCm = d.widthCm ?? 10;
      const designScale = widthCm / 25;
      return {
        slot: d.slot,
        previewUrl: d.previewUrl,
        placement,
        designScale,
      };
    })
    .filter((d): d is NonNullable<typeof d> => d !== null);

  const cycleView = () => {
    const idx = VIEW_ORDER.indexOf(view);
    const next = VIEW_ORDER[(idx + 1) % VIEW_ORDER.length] ?? view;
    setView(next);
  };

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
      <div className="relative h-full w-full">
        <img
          src={getMockupImagePath(slug, colorSlug, view)}
          alt=""
          className="h-full w-full object-contain"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
          }}
        />
        {designsForView.map(({ slot, previewUrl, placement, designScale }) => (
          <div
            key={slot}
            className="absolute flex items-center justify-center overflow-visible"
            style={{
              left: `${placement.xPercent * 100}%`,
              top: `${placement.yPercent * 100}%`,
              width: `${placement.widthPercent * 100}%`,
              height: `${placement.heightPercent * 100}%`,
            }}
          >
            <div
              className="flex shrink-0 items-center justify-center"
              style={{ width: `${designScale * 100}%` }}
            >
              <img
                src={previewUrl}
                alt=""
                draggable={false}
                className="h-auto w-full"
              />
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={cycleView}
        aria-label={`Rotate view (${view})`}
        className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-md bg-white/90 text-neutral-600 shadow-sm transition-colors hover:bg-white hover:text-neutral-900"
      >
        <ArrowPathIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
