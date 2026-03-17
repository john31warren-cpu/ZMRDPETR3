/**
 * Audit mockup souborů a placements pro polo + apron produkty.
 * Výstup: report chybějících mockupů a stav placements.
 */

import { existsSync } from "fs";
import { join } from "path";
import { poloShirtsProducts } from "../content/products/polo-shirts/products";
import { apronsProducts } from "../content/products/aprons/products";
import { polosPlacements } from "../lib/editor/placements/polos";
import { apronsPlacements } from "../lib/editor/placements/aprons";
import { toColorSlug } from "../lib/editor/mockups";

const VIEWS = ["front", "back", "left", "right"] as const;
const MOCKUPS_DIR = join(process.cwd(), "public/editor/mockups");

const ALL_PLACEMENTS = { ...polosPlacements, ...apronsPlacements };

function main() {
  const missingMockups: { product: string; slug: string; color: string; missing: string[] }[] = [];
  const productsWithPlacements: string[] = [];
  const productsWithoutPlacements: string[] = [];

  const allProducts = [...poloShirtsProducts, ...apronsProducts];

  for (const product of allProducts) {
    const slug = product.slug;
    const hasPlacements = slug in ALL_PLACEMENTS;
    if (hasPlacements) {
      productsWithPlacements.push(slug);
    } else {
      productsWithoutPlacements.push(slug);
    }

    const mockupDir = join(MOCKUPS_DIR, slug);
    if (!existsSync(mockupDir)) {
      for (const c of product.colors) {
        missingMockups.push({
          product: product.name,
          slug,
          color: c.name,
          missing: ["front", "back", "left", "right"],
        });
      }
      continue;
    }

    for (const c of product.colors) {
      const colorSlug = toColorSlug(c.name);
      const missing: string[] = [];
      for (const view of VIEWS) {
        const file = join(mockupDir, `${colorSlug}_${view}.png`);
        if (!existsSync(file)) {
          missing.push(view);
        }
      }
      if (missing.length > 0) {
        missingMockups.push({
          product: product.name,
          slug,
          color: c.name,
          missing,
        });
      }
    }
  }

  console.log("=== AUDIT REPORT: Polo + Apron Mockups & Placements ===\n");

  console.log("## 1. Chybějící mockupy\n");
  console.log("| Produkt | Slug | Barva | Chybějící view(s) |");
  console.log("|---------|------|-------|-------------------|");
  if (missingMockups.length === 0) {
    console.log("| *(žádné)* | | | |");
  } else {
    for (const m of missingMockups) {
      console.log(`| ${m.product} | ${m.slug} | ${m.color} | ${m.missing.join(", ")} |`);
    }
  }

  console.log("\n## 2. Placements\n");
  console.log("**Produkty S placements:**");
  for (const s of productsWithPlacements) {
    console.log(`- ${s}`);
  }
  console.log("\n**Produkty BEZ placements:**");
  if (productsWithoutPlacements.length === 0) {
    console.log("- *(žádné)*");
  } else {
    for (const s of productsWithoutPlacements) {
      console.log(`- ${s} – doplnit data z rozmery.txt`);
    }
  }

  console.log("\n---");
  console.log(`Celkem produktů: ${allProducts.length}`);
  console.log(`S placements: ${productsWithPlacements.length}`);
  console.log(`Bez placements: ${productsWithoutPlacements.length}`);
  console.log(`Chybějících mockup záznamů: ${missingMockups.length}`);
}

main();
