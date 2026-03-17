import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "beechfield-knitted-hat": 3.56,
  "beechfield-heritage-beanie": 4.71,
  "beechfield-5-panel-snapback-rapper-cap": 4.83,
  "beechfield-snowstar-beanie": 5.12,
  "beechfield-ultimate-5-panel-cap": 5.15,
  "beechfield-snapback-trucker-bc640": 5.18,
};

/** Blank tiers per caps-and-hats slug. All tiers same price (no quantity discount), 500+ = null. */
const capsAndHatsBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  capsAndHatsBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getCapsAndHatsBlankTiers(slug: string): PricingTier[] | null {
  return capsAndHatsBlankTiers[slug] ?? null;
}
