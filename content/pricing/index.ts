import { GLOBAL_EMBROIDERY_TIERS, GLOBAL_PRINT_TIERS } from "./global";
import { getApronsBlankTiers } from "./aprons";
import { getCapsAndHatsBlankTiers } from "./caps-and-hats";
import { getChefsBlankTiers } from "./chefs";
import { getHiVisBlankTiers } from "./hi-vis";
import { getHealthcareBlankTiers } from "./healthcare";
import { getHoodiesBlankTiers } from "./hoodies";
import { getJacketsBlankTiers } from "./jackets";
import { getBlankTiersBySlug } from "./polo-shirts";
import { getPpeBlankTiers } from "./ppe";
import { getScrubsBlankTiers } from "./scrubs";
import { getBlankTiersBySlug as getTShirtsBlankTiers } from "./t-shirts";
import type { ProductPricingTables } from "./types";

/**
 * Returns full pricing tables for a product slug.
 * Blank: per-product from content/pricing.
 * Print, Embroidery: global.
 */
export function getPricingTablesBySlug(
  slug: string
): ProductPricingTables | null {
  const blank =
    getBlankTiersBySlug(slug) ??
    getTShirtsBlankTiers(slug) ??
    getCapsAndHatsBlankTiers(slug) ??
    getHoodiesBlankTiers(slug) ??
    getApronsBlankTiers(slug) ??
    getChefsBlankTiers(slug) ??
    getHealthcareBlankTiers(slug) ??
    getJacketsBlankTiers(slug) ??
    getScrubsBlankTiers(slug) ??
    getPpeBlankTiers(slug) ??
    getHiVisBlankTiers(slug) ??
    null;
  if (!blank) return null;

  return {
    blank,
    print: GLOBAL_PRINT_TIERS,
    embroidery: GLOBAL_EMBROIDERY_TIERS,
  };
}

export type { ProductPricingTables, PricingTier } from "./types";
export {
  PRICING_TIER_LABELS,
  EMBROIDERY_TIER_LABELS,
  getTierIndexForBlank,
} from "./types";
