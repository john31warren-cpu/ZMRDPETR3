/**
 * Sector configuration - maps sectors to product categories.
 * Each sector shows products from its mapped categories (each sector = different products).
 */
import { CATEGORY_PRODUCTS } from "content/products/category-registry";
import type { StaticCatalogProduct } from "content/products/types";

export type SectorCategoryCard = {
  slug: string;
  displayLabel: string;
  /** Optional: filter products by name - regex pattern string (e.g. "vest|waistcoat" for Hi-Vis Vests) */
  nameFilter?: string;
};

export type SectorConfig = {
  slug: string;
  label: string;
  /** Category slugs whose products appear on this sector page */
  categorySlugs: string[];
  /** Intro paragraph for the sector products page (no Clothes2order - use Workwear&Print or "we") */
  introText?: string;
  /** Optional: custom page title (e.g. "Custom Healthcare Uniforms"). Falls back to "Personalised {label} Workwear" if omitted. */
  pageTitle?: string;
  /** Optional: custom category cards for sector page (display order + labels). Falls back to categorySlugs if omitted. */
  categoryCards?: SectorCategoryCard[];
};

export const SECTOR_CONFIGS: SectorConfig[] = [
  {
    slug: "construction",
    label: "Construction",
    categorySlugs: ["hi-vis", "workwear", "womens", "polo-shirts", "jackets", "trousers", "ppe"],
    introText:
      "Our range of personalised construction workwear is designed for builders, contractors and trade professionals who require durable and practical clothing for demanding job sites. At Workwear&Print, we supply construction workwear and branded uniforms suitable for building companies, trades and construction teams.\n\nMany of our garments can be customised with logo printing or embroidery, helping businesses create professional uniforms that represent their company on site.",
    categoryCards: [
      { slug: "workwear", displayLabel: "Mens Workwear" },
      { slug: "womens", displayLabel: "Women's Workwear" },
      { slug: "hi-vis", displayLabel: "Hi-Vis Workwear" },
      { slug: "polo-shirts", displayLabel: "Polo Shirts" },
      { slug: "jackets", displayLabel: "Jackets" },
      { slug: "trousers", displayLabel: "Trousers" },
      { slug: "hi-vis", displayLabel: "Hi-Vis Vests", nameFilter: "vest|waistcoat" },
      { slug: "ppe", displayLabel: "PPE" },
    ],
  },
  {
    slug: "healthcare",
    label: "Healthcare",
    pageTitle: "Custom Healthcare Uniforms and Medical Workwear",
    categorySlugs: ["tunics", "scrubs", "womens", "workwear", "chefs", "tabards", "healthcare"],
    introText:
      "Our range of custom healthcare uniforms is designed for professionals working in medical and care environments. At Workwear&Print, we supply practical and professional healthcare workwear suitable for care homes, clinics, dental practices and healthcare teams who require comfortable and reliable uniforms.\n\nMany garments can be customised with logo embroidery or printing, helping healthcare organisations create a consistent and professional team appearance.",
    categoryCards: [
      { slug: "tunics", displayLabel: "Tunics" },
      { slug: "scrubs", displayLabel: "Scrubs" },
      { slug: "womens", displayLabel: "Women's Workwear" },
      { slug: "workwear", displayLabel: "Men's Workwear" },
      { slug: "scrubs", displayLabel: "Premium Scrubs", nameFilter: "barco|premium" },
      { slug: "chefs", displayLabel: "Chefs Whites" },
      { slug: "healthcare", displayLabel: "Beauty Tunics", nameFilter: "la-beeby|beauty" },
      { slug: "tabards", displayLabel: "Tabards" },
      { slug: "scrubs", displayLabel: "Cherokee Scrubs", nameFilter: "cherokee" },
    ],
  },
  {
    slug: "transport-logistics",
    label: "Transport & Logistics",
    pageTitle: "Custom Transport and Logistics Workwear",
    categorySlugs: ["hi-vis", "workwear", "jackets", "trousers", "ppe", "polo-shirts"],
    introText:
      "Our range of custom transport and logistics workwear is designed for drivers, warehouse teams and logistics professionals who require comfortable and practical clothing for demanding work environments. At Workwear&Print, we supply uniforms for transport companies, delivery teams and logistics businesses looking for durable workwear suitable for everyday operations.\n\nMany garments can be customised with logo printing or embroidery, helping companies create professional uniforms that represent their brand on the road and in the workplace.",
  },
  {
    slug: "hospitality",
    label: "Hospitality",
    categorySlugs: ["polo-shirts", "chefs", "tunics", "aprons", "t-shirts"],
  },
  {
    slug: "facilities",
    label: "Facilities",
    pageTitle: "Facilities Management Workwear",
    categorySlugs: ["workwear", "polo-shirts", "t-shirts", "hoodies", "jackets"],
    introText:
      "Our range of facilities management workwear is designed for professionals working in cleaning, maintenance and property services. At Workwear&Print, we supply practical and durable uniforms for facilities teams, helping businesses provide their staff with comfortable and professional clothing suitable for everyday tasks.\n\nMany garments can be customised with logo printing or embroidery, allowing companies to create branded uniforms that represent their business across multiple sites and workplaces.",
  },
];

export const SECTOR_CONFIG_MAP = new Map(
  SECTOR_CONFIGS.map((s) => [s.slug, s])
);

/**
 * Get all products for a sector (from its mapped categories).
 * Each product is augmented with categorySlug for correct product page links.
 */
export function getProductsForSector(sectorSlug: string): (StaticCatalogProduct & { categorySlug: string })[] {
  const config = SECTOR_CONFIG_MAP.get(sectorSlug);
  if (!config) return [];

  const result: (StaticCatalogProduct & { categorySlug: string })[] = [];
  const seenSlugs = new Set<string>();

  for (const catSlug of config.categorySlugs) {
    const products = CATEGORY_PRODUCTS[catSlug];
    if (!products) continue;

    for (const p of products) {
      if (seenSlugs.has(p.slug)) continue;
      seenSlugs.add(p.slug);
      result.push({ ...p, categorySlug: catSlug });
    }
  }

  return result;
}
