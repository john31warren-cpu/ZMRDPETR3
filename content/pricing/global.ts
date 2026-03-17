import type { PricingTier } from "./types";

/** Global Print tiers – same for all products. */
export const GLOBAL_PRINT_TIERS: PricingTier[] = [
  { price: 5.99, discount: "—" },
  { price: 5.99, discount: "—" },
  { price: 4.5, discount: "-25%" },
  { price: 3.25, discount: "-46%" },
  { price: 2.75, discount: "-54%" },
  { price: 2.25, discount: "-62%" },
  { price: null, discount: "—" },
];

/** Global Embroidery tiers – same for all products. Different quantity labels. */
export const GLOBAL_EMBROIDERY_TIERS: PricingTier[] = [
  { price: 8.49, discount: "—" },
  { price: 6.25, discount: "-26%" },
  { price: 4.99, discount: "-41%" },
  { price: 3.75, discount: "-56%" },
  { price: 3.25, discount: "-62%" },
  { price: 2.5, discount: "-71%" },
  { price: null, discount: "—" },
];
