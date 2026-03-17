import type { PricingTier } from "./types";
import { roundToNicePrice } from "lib/pricing/round-price";

const DASH = "\u2014";
const PRICING_BLANK_MARKUP = 1.4;

/** Base prices from pricing (1).csv (first SKU per product). */
const BASE_PRICES: Record<string, number> = {
  "barco-one-pulse-scrub-top": 37.5,
  "behrens-contrast-trim-smart-scrub-top": 14.37,
  "behrens-plain-smart-scrub-top": 14.67,
  "cherokee-scrub-pants": 19.75,
  "cherokee-scrub-top": 15.92,
  "cherokee-unisex-v-neck-scrub-top": 19.31,
  "dickies-scrub-set": 29.1,
  "greys-anatomy-evolve-journey-scrub-top": 30.12,
  "key-scrubs-lightweight-scrub-top": 10.95,
  "key-scrubs-smart-scrub-v-neck-scrub-top": 11.13,
  "key-scrubs-v-neck-lightweight-scrub-top-with-trim": 12.77,
  "onna-by-premier-womens-invincible-onna-stretch-tunic": 34.08,
  "skechers-breeze-scrub-top": 27.77,
  "skechers-breeze-trouser": 32.08,
};

/** Blank tiers per scrubs slug. All tiers same price (no quantity discount), 500+ = null. */
const scrubsBlankTiers: Record<string, PricingTier[]> = {};

for (const [slug, base] of Object.entries(BASE_PRICES)) {
  const price = roundToNicePrice(base * PRICING_BLANK_MARKUP);
  scrubsBlankTiers[slug] = [
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price, discount: DASH },
    { price: null, discount: DASH },
  ];
}

export function getScrubsBlankTiers(slug: string): PricingTier[] | null {
  return scrubsBlankTiers[slug] ?? null;
}
