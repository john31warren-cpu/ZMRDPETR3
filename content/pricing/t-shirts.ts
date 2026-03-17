import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "gildan-mens-ring-spun-softstyle-t-shirt": 5.69,
  "fruit-of-the-loom-original-t-shirt": 2.89,
  "stanley-stella-unisex-creator-2-0-iconic-t-shirt": 9.02,
  "gildan-heavy-cotton-adult-t-shirt": 6.35,
  "awdis-cool-t-shirt": 8.44,
  "fruit-of-the-loom-premium-heavyweight-t-shirt": 5.87,
  "anthem-organic-vegan-t-shirt": 9.34,
  "bella-canvas-unisex-jersey-crew-neck-tee": 9.78,
};

/** Blank tiers per t-shirt slug. All tiers same price (no quantity discount), 500+ = null. */
const tShirtsBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  tShirtsBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getBlankTiersBySlug(slug: string): PricingTier[] | null {
  return tShirtsBlankTiers[slug] ?? null;
}
