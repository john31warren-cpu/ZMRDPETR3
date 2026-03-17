import {
  CATEGORY_DISPLAY_NAMES,
  CATEGORY_PRODUCTS,
} from "content/products/category-registry";
import type { StaticCatalogProduct } from "content/products/types";
import { getProductsWithDisplayColors } from "lib/products/products-with-display-colors";

/** Custom category order for All Products page. */
const ALL_PRODUCTS_CATEGORY_ORDER = [
  "t-shirts",
  "polo-shirts",
  "hi-vis",
  "hoodies",
  "jackets",
  "trousers",
  "ppe-shoes",
  "caps-and-hats",
  "ppe-helmets",
  "ppe-gloves",
  "ppe-masks",
  "ppe-ear-defenders",
  "ppe-other",
  "shirts",
  "tabards",
  "aprons",
  "tunics",
  "scrubs",
  "healthcare",
  "chefs",
  "womens",
] as const;

type PpeSubType =
  | "shoes"
  | "helmets"
  | "gloves"
  | "masks"
  | "ear-defenders"
  | "other";

function getPpeProductSubType(p: StaticCatalogProduct): PpeSubType {
  const n = p.name.toLowerCase();
  const s = p.slug.toLowerCase();
  if (s.includes("shoe") || s.includes("boot")) return "shoes";
  if (
    s.includes("helmet") ||
    s.includes("hard-hat") ||
    s.includes("bump-cap") ||
    n.includes("helmet") ||
    n.includes("hard hat") ||
    n.includes("bump cap")
  )
    return "helmets";
  if (s.includes("glove") || n.includes("glove")) return "gloves";
  if (
    s.includes("respirator") ||
    s.includes("mask") ||
    n.includes("respirator") ||
    n.includes("mask")
  )
    return "masks";
  if (s.includes("ear-defender") || n.includes("ear defender"))
    return "ear-defenders";
  return "other";
}

function applyProductAdjacency(
  products: StaticCatalogProduct[],
  rules: { after: string; move: string }[]
): StaticCatalogProduct[] {
  const result = [...products];
  const slugToIndex = new Map<string, number>();
  result.forEach((p, i) => slugToIndex.set(p.slug, i));

  for (const { after, move } of rules) {
    const moveIdx = slugToIndex.get(move);
    const afterIdx = slugToIndex.get(after);
    if (moveIdx == null || afterIdx == null) continue;
    if (moveIdx === afterIdx + 1) continue;

    const [item] = result.splice(moveIdx, 1);
    if (!item) continue;
    let newAfterIdx = slugToIndex.get(after)!;
    if (moveIdx < newAfterIdx) newAfterIdx--;
    result.splice(newAfterIdx + 1, 0, item);
    result.forEach((p, i) => slugToIndex.set(p.slug, i));
  }
  return result;
}

/** Product slug to show first on All Products page. */
const ALL_PRODUCTS_FIRST_SLUG = "fruit-of-the-loom-premium-100-cotton-pique-polo";

/** Products to place at specific positions (1-based). Applied after first-product move. */
const ALL_PRODUCTS_POSITION_RULES: { slug: string; position: number }[] = [
  { slug: "gildan-adult-hooded-sweatshirt", position: 4 },
  { slug: "result-compass-padded-softshell-gilet", position: 7 },
  { slug: "russell-work-trousers", position: 12 },
];

const PRODUCT_ADJACENCY_RULES: { after: string; move: string }[] = [
  {
    after: "result-compass-padded-softshell-gilet",
    move: "result-recycled-womens-2-layer-printable-softshell-bodywarmer",
  },
  {
    after: "uneek-premium-full-zip-fleece",
    move: "result-recycled-womens-2-layer-printable-softshell-jacket",
  },
  {
    after: "result-recycled-womens-2-layer-printable-softshell-jacket",
    move: "uneek-ladies-fleece-jacket",
  },
  {
    after: "uneek-polo-shirt-ladies",
    move: "russell-ladies-stretch-pique-polo-shirt",
  },
  {
    after: "awdis-varsity-hoodie",
    move: "russell-womens-authentic-zipped-hooded-sweatshirt",
  },
];

/** Categories that form the "main" stream – interleave hi-vis/trousers between these. */
const MAIN_STREAM_CATEGORIES = ["t-shirts", "polo-shirts", "hoodies"] as const;

function isHiVisJacket(p: StaticCatalogProduct): boolean {
  const n = p.name.toLowerCase();
  const s = p.slug.toLowerCase();
  return (
    /jacket|vest|gilet|bodywarmer|waistcoat|softshell/i.test(n) ||
    /jacket|vest|gilet|bodywarmer|waistcoat|softshell/.test(s)
  );
}

function isHiVisTshirt(p: StaticCatalogProduct): boolean {
  const n = p.name.toLowerCase();
  const s = p.slug.toLowerCase();
  return (
    /t-shirt|polo\s*shirt|polo shirt/i.test(n) ||
    /t-shirt|polo-shirt|polo shirt/.test(s)
  );
}

function interleaveProducts(
  items: StaticCatalogProduct[],
  categoryBySlug: Map<string, string>
): StaticCatalogProduct[] {
  const main: StaticCatalogProduct[] = [];
  const hiVisJacket: StaticCatalogProduct[] = [];
  const trousers: StaticCatalogProduct[] = [];
  const hiVisTshirt: StaticCatalogProduct[] = [];
  const other: StaticCatalogProduct[] = [];

  for (const p of items) {
    const cat = categoryBySlug.get(p.slug) ?? "";
    if (cat === "hi-vis") {
      if (isHiVisJacket(p)) hiVisJacket.push(p);
      else if (isHiVisTshirt(p)) hiVisTshirt.push(p);
      else hiVisJacket.push(p);
    } else if (cat === "trousers") {
      trousers.push(p);
    } else if (MAIN_STREAM_CATEGORIES.includes(cat as (typeof MAIN_STREAM_CATEGORIES)[number])) {
      main.push(p);
    } else {
      other.push(p);
    }
  }

  const result: StaticCatalogProduct[] = [];
  const MAIN_BATCH = 3;
  const insertPools = [hiVisJacket, trousers, hiVisTshirt] as const;
  let mainIdx = 0;
  const insertIndices = [0, 0, 0];

  while (
    mainIdx < main.length ||
    insertIndices.some((i, pool) => i < (insertPools[pool]?.length ?? 0))
  ) {
    for (let i = 0; i < MAIN_BATCH && mainIdx < main.length; i++) {
      const item = main[mainIdx++];
      if (item) result.push(item);
    }
    for (let p = 0; p < insertPools.length; p++) {
      const pool = insertPools[p];
      const idx = insertIndices[p] ?? 0;
      if (pool && idx < pool.length) {
        const item = pool[idx];
        if (item) result.push(item);
        insertIndices[p] = idx + 1;
        break;
      }
    }
  }

  return [...result, ...other];
}

export function buildAllProductsAndHrefMap(): {
  products: StaticCatalogProduct[];
  productHrefMap: Record<string, string>;
} {
  const productHrefMap: Record<string, string> = {};
  const categoryBySlug = new Map<string, string>();
  const products: StaticCatalogProduct[] = [];
  const seenSlugs = new Set<string>();

  const allCategories = new Set(Object.keys(CATEGORY_DISPLAY_NAMES));
  allCategories.delete("workwear");

  const orderedSlugs: string[] = [
    ...ALL_PRODUCTS_CATEGORY_ORDER,
    ...Array.from(allCategories).filter(
      (s) =>
        s !== "ppe" &&
        !ALL_PRODUCTS_CATEGORY_ORDER.includes(
          s as (typeof ALL_PRODUCTS_CATEGORY_ORDER)[number]
        )
    ),
  ];

  for (const slug of orderedSlugs) {
    if (slug.startsWith("ppe-")) {
      const ppeProducts = CATEGORY_PRODUCTS["ppe"];
      if (!ppeProducts) continue;
      const subType = slug.replace("ppe-", "") as PpeSubType;
      for (const p of ppeProducts) {
        if (getPpeProductSubType(p) !== subType) continue;
        if (seenSlugs.has(p.slug)) continue;
        seenSlugs.add(p.slug);
        products.push(p);
        categoryBySlug.set(p.slug, "ppe");
        productHrefMap[p.slug] = `/product/ppe/${p.slug}`;
      }
      continue;
    }

    const categoryProducts = CATEGORY_PRODUCTS[slug];
    if (!categoryProducts || categoryProducts.length === 0) continue;

    for (const p of categoryProducts) {
      if (seenSlugs.has(p.slug)) continue;
      seenSlugs.add(p.slug);
      products.push(p);
      categoryBySlug.set(p.slug, slug);
      productHrefMap[p.slug] = `/product/${slug}/${p.slug}`;
    }
  }

  const interleaved = interleaveProducts(products, categoryBySlug);
  const reordered = applyProductAdjacency(
    interleaved,
    PRODUCT_ADJACENCY_RULES
  );
  const firstIdx = reordered.findIndex((p) => p.slug === ALL_PRODUCTS_FIRST_SLUG);
  if (firstIdx > 0) {
    const [item] = reordered.splice(firstIdx, 1);
    if (item) reordered.unshift(item);
  }
  for (const { slug, position } of [...ALL_PRODUCTS_POSITION_RULES].sort(
    (a, b) => b.position - a.position
  )) {
    const idx = reordered.findIndex((p) => p.slug === slug);
    if (idx < 0) continue;
    const targetIdx = Math.min(position - 1, reordered.length - 1);
    if (idx === targetIdx) continue;
    const [item] = reordered.splice(idx, 1);
    if (!item) continue;
    const insertIdx = idx < targetIdx ? targetIdx - 1 : targetIdx;
    reordered.splice(insertIdx, 0, item);
  }
  return {
    products: getProductsWithDisplayColors(reordered),
    productHrefMap,
  };
}
