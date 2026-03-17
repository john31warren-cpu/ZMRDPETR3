/**
 * Bestselling categories for the homepage section.
 * Images are in public/categories/ (see imageSrc per entry).
 */
export type BestsellingCategory = {
  slug: string;
  label: string;
  imageSrc?: string;
};

export const BESTSELLING_CATEGORIES: BestsellingCategory[] = [
  { slug: "t-shirts", label: "T-shirts", imageSrc: "/categories/tshirt-categories.webp" },
  { slug: "hoodies", label: "Hoodies", imageSrc: "/categories/hoodie_categories.webp" },
  { slug: "polo-shirts", label: "Polo shirts", imageSrc: "/categories/polo_shirt_categories.webp" },
  { slug: "jackets", label: "Jackets", imageSrc: "/categories/jacket_categories.webp" },
  { slug: "caps-and-hats", label: "Caps & hats", imageSrc: "/categories/caps_categories.webp" },
  { slug: "sportswear", label: "Sportswear", imageSrc: "/categories/sportswear_categories.webp" },
  { slug: "hi-vis", label: "Hi vis", imageSrc: "/categories/hi_vis_categories.webp" },
  { slug: "bags", label: "Bags", imageSrc: "/categories/bags_categories.webp" },
  { slug: "aprons", label: "Aprons", imageSrc: "/categories/aprons_categories.webp" },
];
