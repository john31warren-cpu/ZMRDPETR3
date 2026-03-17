import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "portwest-chef-cotton-mesh-air-t-shirt": 18.68,
  "portwest-chefs-mesh-air-pro-short-sleeve-jacket": 22.68,
  "portwest-cotton-mesh-air-chef-trousers": 23.4,
  "premier-chefs-coolchecker-long-sleeve-jacket": 24.77,
  "premier-chefs-essential-long-sleeve-jacket": 19.44,
  "premier-chefs-essential-short-sleeve-jacket": 17.44,
  "premier-chefs-skull-cap": 6.56,
  "premier-ladies-long-sleeve-chefs-jacket": 24.72,
  "premier-ladies-short-sleeve-chefs-jacket": 21.1,
  "premier-short-sleeve-chefs-jacket": 21,
  "premier-studded-front-long-sleeve-chefs-jacket": 24.68,
  "premier-studded-front-short-sleeve-chefs-jacket": 20.32,
};

/** Blank tiers per chefs slug. All tiers same price (no quantity discount), 500+ = null. */
const chefsBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  chefsBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getChefsBlankTiers(slug: string): PricingTier[] | null {
  return chefsBlankTiers[slug] ?? null;
}
