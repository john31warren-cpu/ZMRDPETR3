/**
 * Shop by Sector - sectors and their links.
 * Use image for visual cards, or cta for the special "100+ wearers" card.
 */
export type SectorCard = {
  label: string;
  href: string;
  image?: string;
  cta?: {
    headline: string;
    buttonText: string;
    subtext: string;
  };
};

export const SECTOR_CARDS: SectorCard[] = [
  {
    label: "Construction",
    href: "/sector/construction",
    image: "/construction-workwear-camberley.png",
  },
  {
    label: "Healthcare",
    href: "/sector/healthcare",
    image: "/healthcare-workwear-camberley.png",
  },
  {
    label: "Transport & Logistics",
    href: "/sector/transport-logistics",
    image: "/transport-logistics-workwear-camberley.png",
  },
  {
    label: "Facilities",
    href: "/sector/facilities",
    image: "/facilities-workwear-camberley.png",
  },
];
