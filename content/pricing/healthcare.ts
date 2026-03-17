import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "la-beeby-amie-sleeveless-wrap-tunic": 52.14,
  "la-beeby-beau-asymmetrical-tunic": 52.14,
  "la-beeby-celeste-womens-tunic": 60.12,
  "la-beeby-stephane-mens-shirt": 55,
  "premier-ladies-camellia-short-sleeve-tunic": 24.26,
  "premier-ladies-orchid-short-sleeve-tunic": 23.14,
};

/** Blank tiers per healthcare slug. All tiers same price (no quantity discount), 500+ = null. */
const healthcareBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  healthcareBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getHealthcareBlankTiers(slug: string): PricingTier[] | null {
  return healthcareBlankTiers[slug] ?? null;
}
