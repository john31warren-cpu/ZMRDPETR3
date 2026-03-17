/**
 * Hero carousel slides. Swap copy and add image paths (e.g. public/hero-1.jpg) when ready.
 * If image is omitted, a neutral placeholder is shown.
 */
export type HeroSlide = {
  image?: string;
  heading: string;
  subtitle: string;
  /** Words or phrases to highlight in yellow (brand color) – overrides global highlightWords */
  highlightWords?: string[];
};

/** Universal hero slides – no location-specific content */
export const UNIVERSAL_HERO_SLIDES: HeroSlide[] = [
  {
    image: "/branded-workwear-camberley-polo-team.png",
    heading: "Custom Workwear\nPrinting & Embroidery\nfor Your Business",
    subtitle: "",
    highlightWords: ["Your Business"],
  },
  {
    image: "/hero-main.png",
    heading: "Corporate Workwear\nwith Custom\nLogo Printing",
    subtitle: "FOR BUSINESSES OF ALL SIZES",
    highlightWords: ["Corporate"],
  },
  {
    image: "/hi-vis-workwear-camberley-construction.png",
    heading: "Branded Workwear\nPolo Shirts, Hoodies & More",
    subtitle: "POLOS, HOODIES, JACKETS, HI-VIS AND MORE",
    highlightWords: ["Branded"],
  },
];

/** Camberley-specific hero slides */
export const CAMBERLEY_HERO_SLIDES: HeroSlide[] = [
  {
    image: "/branded-workwear-camberley-polo-team.png",
    heading: "Custom Workwear\nPrinting & Embroidery\nin Camberley",
    subtitle: "",
  },
  {
    image: "/hero-main.png",
    heading: "Corporate Workwear\nwith Custom\nLogo Printing",
    subtitle: "FOR BUSINESSES OF ALL SIZES",
  },
  {
    image: "/hi-vis-workwear-camberley-construction.png",
    heading: "Branded Workwear\nfor Camberley Businesses",
    subtitle: "POLOS, HOODIES, JACKETS, HI-VIS AND MORE",
  },
];

/** @deprecated Use UNIVERSAL_HERO_SLIDES or CAMBERLEY_HERO_SLIDES */
export const HERO_SLIDES = CAMBERLEY_HERO_SLIDES;
