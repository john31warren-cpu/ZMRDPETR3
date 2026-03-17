import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "amblers-amelia-ladies-safety-shoe": 41.54,
  "amblers-calderdale-safety-boot": 65.38,
  "amblers-detonate-safety-boot": 90,
  "amblers-stone-safety-boot": 67.69,
  "caterpillar-holton-safety-boot": 96.15,
  "caterpillar-pelton-safety-boot": 110,
  "portwest-bump-cap": 10.27,
  "portwest-eagle-ffp2-valved-dolomite-fold-flat-respirator-pack-of-10": 13.41,
  "portwest-endurance-helmet": 10.32,
  "portwest-endurance-hv-clip-on-ear-defenders": 9.95,
  "portwest-endurance-visor-helmet": 12.74,
  "portwest-ffp1-valved-respirator-pack-of-10": 5.83,
  "portwest-furniture-hide-glove": 1.71,
  "portwest-hard-hat": 4.92,
  "portwest-neon-safety-spectacles": 2.24,
  "portwest-premium-chrome-rigger-glove": 1.9,
  "portwest-super-hv-ear-defenders": 6.55,
  "portwest-vhr-advanced-cut-glove-level-e-cut-resistance": 6.05,
};

/** Blank tiers per PPE slug. All tiers same price (no quantity discount), 500+ = null. */
const ppeBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  ppeBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getPpeBlankTiers(slug: string): PricingTier[] | null {
  return ppeBlankTiers[slug] ?? null;
}
