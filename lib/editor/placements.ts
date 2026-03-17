export type MockupPlacement = {
  /** Top-left corner as fraction of mockup width/height (0–1). */
  xPercent: number;
  yPercent: number;
  /** Area size as fraction of mockup width/height (0–1). */
  widthPercent: number;
  heightPercent: number;
};

export type PlacementKey = {
  productSlug: string;
  view: "front" | "back" | "left" | "right";
  positionCode: string;
};

import { MOCKUP_PLACEMENTS_DATA } from "./placements/index";

/**
 * Mockup placements – from C2O preview (container 250×250 px).
 * Data v lib/editor/placements/ – rozdělené podle kategorií (polos, aprons, …).
 */
export { MOCKUP_PLACEMENTS_DATA as MOCKUP_PLACEMENTS } from "./placements/index";

export function getMockupPlacement(
  productSlug: string,
  view: "front" | "back" | "left" | "right",
  positionCode: string
): MockupPlacement | null {
  return MOCKUP_PLACEMENTS_DATA[productSlug]?.[view]?.[positionCode] ?? null;
}

const MOCKUP_VIEWS = ["front", "back", "left", "right"] as const;

/**
 * Returns true if the product has placement configured for this position in at least one view.
 * Use to filter out positions that exist in C2O feed but are not available in C2O editor.
 */
export function hasPlacementForProduct(
  productSlug: string,
  positionCode: string
): boolean {
  return MOCKUP_VIEWS.some(
    (view) => getMockupPlacement(productSlug, view, positionCode) !== null
  );
}

/** Returns true if product has placements (editor mockups). Used to decide whether to filter colors by mockup existence. */
export function hasProductPlacements(productSlug: string): boolean {
  return productSlug in MOCKUP_PLACEMENTS_DATA;
}

