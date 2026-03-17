import type { ProductPlacements } from "./types";

/**
 * Zástěry – placements z C2O preview (container 250×250 px).
 * Pozice odpovídají bib/waist apron layoutu – bib nahoře, kapsy dole.
 */
const placementBibApron: ProductPlacements = {
  front: {
    "17": { xPercent: 0.34, yPercent: 0.1, widthPercent: 0.32, heightPercent: 0.28 },
    "2": { xPercent: 0.28, yPercent: 0.65, widthPercent: 0.22, heightPercent: 0.22 },
    "3": { xPercent: 0.26, yPercent: 0.28, widthPercent: 0.22, heightPercent: 0.22 },
    "4": { xPercent: 0.32, yPercent: 0.25, widthPercent: 0.36, heightPercent: 0.36 },
    "5": { xPercent: 0.52, yPercent: 0.28, widthPercent: 0.22, heightPercent: 0.22 },
    "6": { xPercent: 0.5, yPercent: 0.65, widthPercent: 0.22, heightPercent: 0.22 },
  },
  back: {},
  left: {},
  right: {},
};

/** 3-pocket waist apron – kratší, 3 kapsy v řadě (15=levá, 4=střed, 16=pravá) */
const placement3PocketApron: ProductPlacements = {
  front: {
    "15": { xPercent: 0.18, yPercent: 0.38, widthPercent: 0.28, heightPercent: 0.38 },
    "4": { xPercent: 0.34, yPercent: 0.38, widthPercent: 0.32, heightPercent: 0.38 },
    "16": { xPercent: 0.5, yPercent: 0.38, widthPercent: 0.28, heightPercent: 0.38 },
  },
  back: {},
  left: {},
  right: {},
};

/** Bib apron – jen pozice 17, 3, 5 (Jeans Stitch) */
const placementBibApronMinimal: ProductPlacements = {
  front: {
    "17": { xPercent: 0.34, yPercent: 0.1, widthPercent: 0.32, heightPercent: 0.28 },
    "3": { xPercent: 0.26, yPercent: 0.28, widthPercent: 0.22, heightPercent: 0.22 },
    "5": { xPercent: 0.52, yPercent: 0.28, widthPercent: 0.22, heightPercent: 0.22 },
  },
  back: {},
  left: {},
  right: {},
};

export const apronsPlacements: Record<string, ProductPlacements> = {
  "premier-colours-2-in-1-apron": placementBibApron,
  "premier-colours-3-pocket-apron": placement3PocketApron,
  "premier-colours-bib-apron": placementBibApron,
  "premier-annex-oxford-bib-apron": placementBibApron,
  "premier-jeans-stitch-bib-apron": placementBibApronMinimal,
};
