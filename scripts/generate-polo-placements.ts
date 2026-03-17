/**
 * Generuje lib/editor/placements/polos.ts z rozmery.txt.
 * Mapuje produkty na slugy z katalogu, pozice na view (front/back/left/right).
 * Produkty se stejnými rozměry sdílejí jeden placement objekt (DRY).
 */

import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const POSITION_TO_VIEW: Record<string, "front" | "back" | "left" | "right"> = {
  "2": "front",
  "3": "front",
  "4": "front",
  "5": "front",
  "6": "front",
  "59": "front",
  "60": "front",
  "8": "back",
  "9": "back",
  "12": "back",
  "65": "back",
  "7": "left",
  "1": "right",
};

const NAME_TO_SLUG: Record<string, string> = {
  "Russell Pique Polo Shirt": "russell-pique-polo-shirt",
  "Russell Men's 100% Cotton Polo": "russell-pique-polo-shirt",
  "Russell Ladies Pique Polo": "russell-ladies-pique-polo",
  "Uneek Polo Shirt Ladies": "uneek-polo-shirt-ladies",
  "Asquith & Fox Women's Polo Shirt": "russell-ladies-pique-polo",
  "Fruit Of The Loom Lady-Fit 65/35 Polo": "uneek-polo-shirt-ladies",
  "Fruit of the Loom Long Sleeve Pique Polo Shirt": "fruit-of-the-loom-long-sleeve-pique-polo-shirt",
  "Russell Polo Sweatshirt": "russell-polo-sweatshirt",
  "AWDis Cool Polo Shirt": "awdis-cool-polo", // není v katalogu - přeskočíme
  "Asquith & Fox Men's Classic Polo Shirt": "asquith-fox-mens-classic", // není v katalogu
  "Fruit of the Loom Mens Polycotton Polo Shirt": "fruit-of-the-loom-mens-polycotton-polo-shirt",
  "Regatta Men's Pro 50/50 Pique Polo Shirt": "regatta-mens-pro-50-50-pique-polo-shirt",
  "Fruit of the Loom Poly Cotton Heavy Polo Shirt": "fruit-of-the-loom-mens-polycotton-polo-shirt",
  "Asquith & Fox Men's Classic Fit Contrast Polo": "asquith-fox-contrast", // není v katalogu
  "Fruit Of The Loom Premium 100% Cotton Pique Polo": "fruit-of-the-loom-premium-100-cotton-pique-polo",
  "Tee Jays Men's Luxury Stretch Polo": "tee-jays", // není v katalogu
  "Uneek Polo Shirt Classic Pique": "uneek-polo-shirt-classic-pique",
  "Pro RTX Polo Shirt": "pro-rtx-polo-shirt",
  "Uneek Polo Shirt Jersey": "uneek-polo-shirt-jersey",
  "B&C Men's Inspire Organic Polo": "bc-mens-inspire", // není v katalogu
  "Pro RTX Long Sleeve Polo": "pro-rtx-long-sleeve-polo",
  "Uneek Long Sleeve Pique Polo": "uneek-long-sleeve-pique-polo",
  "Premier Contrast Coolchecker Polo Shirt": "premier-contrast-coolchecker-polo-shirt",
  "Premier Coolchecker Pique Polo": "premier-coolchecker-pique-polo",
  "Premier Coolchecker Stud Pique Polo Shirt": "premier-coolchecker-stud-pique-polo-shirt",
  "Premier Ladies Coolchecker Pique Polo": "premier-ladies-coolchecker-pique-polo",
  "Premier Women's Coolchecker Plus Pique Polo Shirt": "premier-womens-coolchecker-plus-pique-polo-shirt",
  "Regatta Men's Pro 50_50 Pique Polo Shirt": "regatta-mens-pro-50-50-pique-polo-shirt",
};

const CATALOG_SLUGS = [
  "fruit-of-the-loom-premium-100-cotton-pique-polo",
  "fruit-of-the-loom-mens-polycotton-polo-shirt",
  "fruit-of-the-loom-long-sleeve-pique-polo-shirt",
  "pro-rtx-polo-shirt",
  "pro-rtx-long-sleeve-polo",
  "regatta-mens-pro-50-50-pique-polo-shirt",
  "russell-ladies-pique-polo",
  "russell-pique-polo-shirt",
  "russell-polo-sweatshirt",
  "uneek-long-sleeve-pique-polo",
  "uneek-polo-shirt-classic-pique",
  "uneek-polo-shirt-jersey",
  "uneek-polo-shirt-ladies",
  "premier-contrast-coolchecker-polo-shirt",
  "premier-coolchecker-pique-polo",
  "premier-coolchecker-stud-pique-polo-shirt",
  "premier-ladies-coolchecker-pique-polo",
  "premier-womens-coolchecker-plus-pique-polo-shirt",
];

function normalizeName(s: string): string {
  return s.replace(/\s*\([^)]*\)\s*/g, "").trim();
}

type PlacementData = {
  front: Record<string, { xPercent: number; yPercent: number; widthPercent: number; heightPercent: number }>;
  back: Record<string, { xPercent: number; yPercent: number; widthPercent: number; heightPercent: number }>;
  left: Record<string, { xPercent: number; yPercent: number; widthPercent: number; heightPercent: number }>;
  right: Record<string, { xPercent: number; yPercent: number; widthPercent: number; heightPercent: number }>;
};

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function formatPlacement(data: PlacementData, indent: string): string[] {
  const out: string[] = [];
  out.push(`${indent}front: {`);
  for (const [code, v] of Object.entries(data.front)) {
    out.push(`${indent}  "${code}": { xPercent: ${round4(v.xPercent)}, yPercent: ${round4(v.yPercent)}, widthPercent: ${round4(v.widthPercent)}, heightPercent: ${round4(v.heightPercent)} },`);
  }
  out.push(`${indent}},`);
  out.push(`${indent}back: {`);
  for (const [code, v] of Object.entries(data.back)) {
    out.push(`${indent}  "${code}": { xPercent: ${round4(v.xPercent)}, yPercent: ${round4(v.yPercent)}, widthPercent: ${round4(v.widthPercent)}, heightPercent: ${round4(v.heightPercent)} },`);
  }
  out.push(`${indent}},`);
  out.push(`${indent}left: {`);
  for (const [code, v] of Object.entries(data.left)) {
    out.push(`${indent}  "${code}": { xPercent: ${round4(v.xPercent)}, yPercent: ${round4(v.yPercent)}, widthPercent: ${round4(v.widthPercent)}, heightPercent: ${round4(v.heightPercent)} },`);
  }
  out.push(`${indent}},`);
  out.push(`${indent}right: {`);
  for (const [code, v] of Object.entries(data.right)) {
    out.push(`${indent}  "${code}": { xPercent: ${round4(v.xPercent)}, yPercent: ${round4(v.yPercent)}, widthPercent: ${round4(v.widthPercent)}, heightPercent: ${round4(v.heightPercent)} },`);
  }
  out.push(`${indent}},`);
  return out;
}

function main() {
  const inputPath = join(process.cwd(), "rozmery.txt");
  const content = readFileSync(inputPath, "utf-8");

  const blocks: { products: string[]; placements: { code: string; left: number; top: number; width: number }[] }[] = [];
  let current: typeof blocks[0] = { products: [], placements: [] };

  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line?.trim() ?? "";

    if (t.startsWith("# ")) {
      if (current.placements.length > 0) {
        blocks.push(current);
        current = { products: [], placements: [] };
      }
      const names = t.slice(2).split(",").map((n) => normalizeName(n.trim()));
      current.products = names;
      continue;
    }

    const match = t.match(/^([a-z\s]+)\s*\((\d+)\):\s*([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)%/i);
    if (match) {
      const [, , code, left, top, width] = match;
      current.placements.push({
        code,
        left: parseFloat(left) / 100,
        top: parseFloat(top) / 100,
        width: parseFloat(width) / 100,
      });
    }
  }
  if (current.placements.length > 0) blocks.push(current);

  const slugToPlacements = new Map<string, PlacementData>();

  for (const block of blocks) {
    const placementsByView: PlacementData = {
      front: {},
      back: {},
      left: {},
      right: {},
    };

    for (const p of block.placements) {
      const view = POSITION_TO_VIEW[p.code];
      if (!view) continue;
      placementsByView[view][p.code] = {
        xPercent: p.left,
        yPercent: p.top,
        widthPercent: p.width,
        heightPercent: p.width,
      };
    }

    for (const name of block.products) {
      const slug = NAME_TO_SLUG[name];
      if (slug && CATALOG_SLUGS.includes(slug)) {
        const existing = slugToPlacements.get(slug);
        if (existing && JSON.stringify(existing) !== JSON.stringify(placementsByView)) {
          console.warn(`Slug ${slug} má různé placements pro "${name}"`);
        }
        slugToPlacements.set(slug, placementsByView);
      }
    }
  }

  const sigToPlacement = new Map<string, PlacementData>();
  const sigToSlugs = new Map<string, string[]>();

  for (const slug of CATALOG_SLUGS) {
    let data = slugToPlacements.get(slug);
    if (!data) {
      data = slugToPlacements.get("fruit-of-the-loom-premium-100-cotton-pique-polo")!;
      if (data) console.warn(`Slug ${slug} není v rozmery.txt, použit fallback`);
    }
    if (!data) continue;

    const sig = JSON.stringify(data);
    if (!sigToPlacement.has(sig)) {
      sigToPlacement.set(sig, data);
      sigToSlugs.set(sig, []);
    }
    sigToSlugs.get(sig)!.push(slug);
  }

  const output: string[] = [];
  output.push('import type { ProductPlacements } from "./types";');
  output.push("");
  output.push("/** Polokošile – placements z C2O preview (rozmery.txt, container 250×250 px) */");
  output.push("");

  let placementIndex = 0;
  const placementRefs = new Map<string, string>();

  for (const [sig, data] of sigToPlacement) {
    const ref = `placementPolo${placementIndex++}`;
    placementRefs.set(sig, ref);
    output.push(`const ${ref}: ProductPlacements = {`);
    output.push(...formatPlacement(data, "  "));
    output.push("};");
    output.push("");
  }

  output.push("export const polosPlacements: Record<string, ProductPlacements> = {");
  for (const [sig, slugs] of sigToSlugs) {
    const ref = placementRefs.get(sig)!;
    for (const slug of slugs) {
      output.push(`  "${slug}": ${ref},`);
    }
  }
  output.push("};");

  const outPath = join(process.cwd(), "lib/editor/placements/polos.ts");
  writeFileSync(outPath, output.join("\n"), "utf-8");
  console.log("Vygenerováno:", outPath);
  console.log("Unikátních placements:", sigToPlacement.size);
  console.log("Produktů:", Array.from(sigToSlugs.values()).flat().length);
}

main();
