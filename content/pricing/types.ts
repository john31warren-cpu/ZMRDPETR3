/**
 * Quantity-based pricing tiers.
 * price: null = "Contact Us".
 * discount: optional display string (e.g. "-15%").
 */
export const PRICING_TIER_LABELS = [
  "1-7",
  "8-14",
  "15-39",
  "40-99",
  "100-249",
  "250-499",
  "500+",
] as const;

export const EMBROIDERY_TIER_LABELS = [
  "1",
  "2-9",
  "10-34",
  "35-99",
  "100-249",
  "250-499",
  "500+",
] as const;

export type PricingTier = {
  price: number | null;
  discount?: string;
};

export type ProductPricingTables = {
  blank: PricingTier[];
  print: PricingTier[];
  embroidery: PricingTier[];
};

/**
 * Get tier index for blank/print (1-7, 8-14, ...).
 * Returns 0-6. 500+ = 6.
 */
export function getTierIndexForBlank(totalQty: number): number {
  if (totalQty <= 0) return 0;
  if (totalQty <= 7) return 0;
  if (totalQty <= 14) return 1;
  if (totalQty <= 39) return 2;
  if (totalQty <= 99) return 3;
  if (totalQty <= 249) return 4;
  if (totalQty <= 499) return 5;
  return 6;
}
