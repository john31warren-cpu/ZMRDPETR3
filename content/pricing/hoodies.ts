import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "awdis-college-hoodie": 19.53,
  "gildan-adult-hooded-sweatshirt": 18.81,
  "fruit-of-the-loom-premium-hooded-sweatshirt": 26.03,
  "russell-authentic-hooded-sweatshirt": 29.8,
  "awdis-varsity-hoodie": 21.66,
};

/** Blank tiers per hoodie slug. All tiers same price (no quantity discount), 500+ = null. */
const hoodiesBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  hoodiesBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getHoodiesBlankTiers(slug: string): PricingTier[] | null {
  return hoodiesBlankTiers[slug] ?? null;
}
