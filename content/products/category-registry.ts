import { apronsProducts, getApronsProductBySlug } from "./aprons/products";
import { capsAndHatsProducts, getCapsAndHatsProductBySlug } from "./caps-and-hats/products";
import { chefsProducts, getChefsProductBySlug } from "./chefs/products";
import { healthcareProducts, getHealthcareProductBySlug } from "./healthcare/products";
import { hi_visProducts, getHiVisProductBySlug } from "./hi-vis/products";
import { hoodiesProducts, getHoodieProductBySlug } from "./hoodies/products";
import { jacketsProducts, getJacketsProductBySlug } from "./jackets/products";
import { poloShirtsProducts, getPoloProductBySlug } from "./polo-shirts/products";
import { ppeProducts, getPpeProductBySlug } from "./ppe/products";
import { scrubsProducts, getScrubsProductBySlug } from "./scrubs/products";
import { shirtsProducts, getShirtsProductBySlug } from "./shirts/products";
import { tabardsProducts, getTabardsProductBySlug } from "./tabards/products";
import { tShirtsProducts, getTShirtProductBySlug } from "./t-shirts/products";
import { trousersProducts, getTrousersProductBySlug } from "./trousers/products";
import { tunicsProducts, getTunicsProductBySlug } from "./tunics/products";
import { womensProducts, getWomensProductBySlug } from "./womens/products";
import { workwearProducts, getWorkwearProductBySlug } from "./workwear/products";
import type { StaticCatalogProduct } from "./types";

type ProductGetter = (slug: string) => StaticCatalogProduct | null;

export const CATEGORY_GETTERS: Record<string, ProductGetter> = {
  aprons: getApronsProductBySlug,
  "caps-and-hats": getCapsAndHatsProductBySlug,
  chefs: getChefsProductBySlug,
  healthcare: getHealthcareProductBySlug,
  "hi-vis": getHiVisProductBySlug,
  hoodies: getHoodieProductBySlug,
  jackets: getJacketsProductBySlug,
  "polo-shirts": getPoloProductBySlug,
  ppe: getPpeProductBySlug,
  scrubs: getScrubsProductBySlug,
  shirts: getShirtsProductBySlug,
  tabards: getTabardsProductBySlug,
  "t-shirts": getTShirtProductBySlug,
  trousers: getTrousersProductBySlug,
  tunics: getTunicsProductBySlug,
  womens: getWomensProductBySlug,
  workwear: getWorkwearProductBySlug,
};

export const CATEGORY_PRODUCTS: Record<string, StaticCatalogProduct[]> = {
  aprons: apronsProducts,
  "caps-and-hats": capsAndHatsProducts,
  chefs: chefsProducts,
  healthcare: healthcareProducts,
  "hi-vis": hi_visProducts,
  hoodies: hoodiesProducts,
  jackets: jacketsProducts,
  "polo-shirts": poloShirtsProducts,
  ppe: ppeProducts,
  scrubs: scrubsProducts,
  shirts: shirtsProducts,
  tabards: tabardsProducts,
  "t-shirts": tShirtsProducts,
  trousers: trousersProducts,
  tunics: tunicsProducts,
  womens: womensProducts,
  workwear: workwearProducts,
};

/** All products flattened with category, for size guides dropdown etc. */
export type ProductForSelect = {
  category: string;
  slug: string;
  name: string;
  sku: string;
  /** Extracted sizing table HTML from product description, or null if none */
  sizingTableHtml: string | null;
};

const SIZING_TABLE_REGEX =
  /<table[^>]*wcm_sizing_table[^>]*>[\s\S]*?<\/table>/gi;

function extractSizingTables(description: string | undefined): string | null {
  if (!description) return null;
  const matches = description.match(SIZING_TABLE_REGEX);
  if (!matches || matches.length === 0) return null;
  return matches.join("");
}

export function getAllProductsForSelect(): ProductForSelect[] {
  const result: ProductForSelect[] = [];
  for (const [category, products] of Object.entries(CATEGORY_PRODUCTS)) {
    for (const p of products) {
      result.push({
        category,
        slug: p.slug,
        name: p.name,
        sku: p.sku,
        sizingTableHtml: extractSizingTables(p.description),
      });
    }
  }
  return result.sort((a, b) => a.name.localeCompare(b.name));
}

/** Categories where products share mockups – use product.image (main.jpg) for grid instead of first colourful color. */
export const CATEGORIES_USE_MAIN_IMAGE_FOR_GRID = new Set(["hoodies"]);

export const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  aprons: "Aprons",
  "caps-and-hats": "Caps & Hats",
  chefs: "Chefs",
  healthcare: "Healthcare",
  "hi-vis": "Hi-vis",
  hoodies: "Hoodies",
  jackets: "Jackets",
  "polo-shirts": "Polo shirts",
  ppe: "PPE",
  scrubs: "Scrubs",
  shirts: "Shirts",
  tabards: "Tabards",
  "t-shirts": "T-shirts",
  trousers: "Trousers",
  tunics: "Tunics",
  womens: "Women's",
  workwear: "Workwear",
};
