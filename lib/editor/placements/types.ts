/**
 * Shared types for placements data.
 * Struktura: productSlug → view (front|back|left|right) → positionCode → MockupPlacement
 * Hodnoty xPercent, yPercent, widthPercent, heightPercent jsou zlomky 0–1 (z C2O preview 250×250 px).
 */

export type ViewKey = "front" | "back" | "left" | "right";

export type MockupPlacementData = {
  xPercent: number;
  yPercent: number;
  widthPercent: number;
  heightPercent: number;
};

export type ProductPlacements = {
  [K in ViewKey]?: {
    [positionCode: string]: MockupPlacementData;
  };
};

export type PlacementsDataMap = {
  [productSlug: string]: ProductPlacements;
};
