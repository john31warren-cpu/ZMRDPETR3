import type { PricingTier } from "./types";
/** Blank tiers per aprons slug - explicit values provided by user. */
const apronsBlankTiers: Record<string, PricingTier[]> = {
  "premier-colours-2-in-1-apron": [
    { price: 13.05, discount: "—" },
    { price: 11.67, discount: "-11%" },
    { price: 10.98, discount: "-16%" },
    { price: 10.08, discount: "-23%" },
    { price: 9.13, discount: "-30%" },
    { price: 8.21, discount: "-37%" },
    { price: null, discount: "—" },
  ],
  "premier-colours-3-pocket-apron": [
    { price: 10.83, discount: "—" },
    { price: 9.36, discount: "-14%" },
    { price: 8.54, discount: "-21%" },
    { price: 7.83, discount: "-28%" },
    { price: 7.1, discount: "-34%" },
    { price: 6.27, discount: "-42%" },
    { price: null, discount: "—" },
  ],
  "premier-colours-bib-apron": [
    { price: 12.99, discount: "—" },
    { price: 11.04, discount: "-15%" },
    { price: 10.77, discount: "-17%" },
    { price: 10.45, discount: "-20%" },
    { price: 9.1, discount: "-30%" },
    { price: 7.91, discount: "-39%" },
    { price: null, discount: "—" },
  ],
  "premier-annex-oxford-bib-apron": [
    { price: 22.16, discount: "—" },
    { price: 20.34, discount: "-8%" },
    { price: 19.46, discount: "-12%" },
    { price: 17.84, discount: "-19%" },
    { price: 16.15, discount: "-27%" },
    { price: 14.26, discount: "-36%" },
    { price: null, discount: "—" },
  ],
  "premier-jeans-stitch-bib-apron": [
    { price: 17.47, discount: "—" },
    { price: 15.78, discount: "-10%" },
    { price: 14.34, discount: "-18%" },
    { price: 13.5, discount: "-23%" },
    { price: 12.76, discount: "-27%" },
    { price: 11.89, discount: "-32%" },
    { price: null, discount: "—" },
  ],
};

export function getApronsBlankTiers(slug: string): PricingTier[] | null {
  return apronsBlankTiers[slug] ?? null;
}
