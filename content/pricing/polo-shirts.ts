import type { PricingTier } from "./types";

/** Blank tiers per product slug. Print and Embroidery are global. */
const poloShirtsBlankTiers: Record<string, PricingTier[]> = {
  "fruit-of-the-loom-long-sleeve-pique-polo-shirt": [
    { price: 17.14, discount: "\u2014" },
    { price: 15.06, discount: "\u2014" },
    { price: 14.24, discount: "\u2014" },
    { price: 12.58, discount: "\u2014" },
    { price: 11.03, discount: "\u2014" },
    { price: 9.64, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "fruit-of-the-loom-mens-polycotton-polo-shirt": [
    { price: 11.07, discount: "\u2014" },
    { price: 9.36, discount: "\u2014" },
    { price: 8.76, discount: "\u2014" },
    { price: 8.1, discount: "\u2014" },
    { price: 7.47, discount: "\u2014" },
    { price: 6.4, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "fruit-of-the-loom-premium-100-cotton-pique-polo": [
    { price: 12.79, discount: "\u2014" },
    { price: 10.87, discount: "\u2014" },
    { price: 9.78, discount: "\u2014" },
    { price: 9.05, discount: "\u2014" },
    { price: 7.96, discount: "\u2014" },
    { price: 6.86, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "pro-rtx-long-sleeve-polo": [
    { price: 13.16, discount: "\u2014" },
    { price: 12.09, discount: "\u2014" },
    { price: 11.55, discount: "\u2014" },
    { price: 10.3, discount: "\u2014" },
    { price: 9.11, discount: "\u2014" },
    { price: 8.03, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "pro-rtx-polo-shirt": [
    { price: 10.23, discount: "\u2014" },
    { price: 9.14, discount: "\u2014" },
    { price: 8.7, discount: "\u2014" },
    { price: 8.08, discount: "\u2014" },
    { price: 6.92, discount: "\u2014" },
    { price: 5.93, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "regatta-mens-pro-50-50-pique-polo-shirt": [
    { price: 9.26, discount: "\u2014" },
    { price: 8.12, discount: "\u2014" },
    { price: 7.66, discount: "\u2014" },
    { price: 6.7, discount: "\u2014" },
    { price: 5.83, discount: "\u2014" },
    { price: 5.06, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "russell-ladies-pique-polo": [
    { price: 17.88, discount: "\u2014" },
    { price: 15.94, discount: "\u2014" },
    { price: 15.05, discount: "\u2014" },
    { price: 13.94, discount: "\u2014" },
    { price: 12.2, discount: "\u2014" },
    { price: 10.66, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "russell-pique-polo-shirt": [
    { price: 17.88, discount: "\u2014" },
    { price: 15.94, discount: "\u2014" },
    { price: 15.05, discount: "\u2014" },
    { price: 13.94, discount: "\u2014" },
    { price: 12.2, discount: "\u2014" },
    { price: 10.66, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "russell-polo-sweatshirt": [
    { price: 38.96, discount: "\u2014" },
    { price: 35.89, discount: "\u2014" },
    { price: 31.72, discount: "\u2014" },
    { price: 29.76, discount: "\u2014" },
    { price: 27.49, discount: "\u2014" },
    { price: 24.26, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "uneek-long-sleeve-pique-polo": [
    { price: 12.8, discount: "\u2014" },
    { price: 10.9, discount: "\u2014" },
    { price: 10.32, discount: "\u2014" },
    { price: 9.44, discount: "\u2014" },
    { price: 8.38, discount: "\u2014" },
    { price: 7.4, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "uneek-polo-shirt-classic-pique": [
    { price: 9.67, discount: "\u2014" },
    { price: 8.85, discount: "\u2014" },
    { price: 8.3, discount: "\u2014" },
    { price: 7.75, discount: "\u2014" },
    { price: 6.51, discount: "\u2014" },
    { price: 5.6, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "uneek-polo-shirt-jersey": [
    { price: 9.61, discount: "\u2014" },
    { price: 8.69, discount: "\u2014" },
    { price: 7.67, discount: "\u2014" },
    { price: 6.99, discount: "\u2014" },
    { price: 6.0, discount: "\u2014" },
    { price: 5.28, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "uneek-polo-shirt-ladies": [
    { price: 11.31, discount: "\u2014" },
    { price: 9.32, discount: "\u2014" },
    { price: 8.81, discount: "\u2014" },
    { price: 8.17, discount: "\u2014" },
    { price: 6.95, discount: "\u2014" },
    { price: 5.92, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "premier-contrast-coolchecker-polo-shirt": [
    { price: 20.99, discount: "\u2014" },
    { price: 20.99, discount: "\u2014" },
    { price: 20.99, discount: "\u2014" },
    { price: 20.99, discount: "\u2014" },
    { price: 20.99, discount: "\u2014" },
    { price: 20.99, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "premier-coolchecker-pique-polo": [
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "premier-coolchecker-stud-pique-polo-shirt": [
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "premier-ladies-coolchecker-pique-polo": [
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: 17.99, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
  "premier-womens-coolchecker-plus-pique-polo-shirt": [
    { price: 24.99, discount: "\u2014" },
    { price: 24.99, discount: "\u2014" },
    { price: 24.99, discount: "\u2014" },
    { price: 24.99, discount: "\u2014" },
    { price: 24.99, discount: "\u2014" },
    { price: 24.99, discount: "\u2014" },
    { price: null, discount: "\u2014" }
  ],
};

export function getBlankTiersBySlug(slug: string): PricingTier[] | null {
  return poloShirtsBlankTiers[slug] ?? null;
}