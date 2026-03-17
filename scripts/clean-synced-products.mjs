#!/usr/bin/env node
/**
 * Remove from products/ those product folders that already have mockups in public/editor/mockups/.
 *
 * For each public/editor/mockups/{productSlug}/ with at least one PNG,
 * find products/{category}/{productSlug}/ and remove it (recursively).
 *
 * Run: node scripts/clean-synced-products.mjs --dry-run   # preview only
 *      node scripts/clean-synced-products.mjs            # actual deletion
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT, "products");
const MOCKUPS_DIR = path.join(ROOT, "public", "editor", "mockups");

function hasPngFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return false;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  return entries.some((e) => e.isFile() && e.name.toLowerCase().endsWith(".png"));
}

function getSyncedProductSlugs() {
  if (!fs.existsSync(MOCKUPS_DIR)) return [];
  const dirs = fs.readdirSync(MOCKUPS_DIR, { withFileTypes: true });
  return dirs
    .filter((d) => d.isDirectory() && hasPngFiles(path.join(MOCKUPS_DIR, d.name)))
    .map((d) => d.name);
}

function findProductSourcePaths(productSlug) {
  const sources = [];
  if (!fs.existsSync(PRODUCTS_DIR)) return sources;

  const categories = fs.readdirSync(PRODUCTS_DIR, { withFileTypes: true });
  for (const cat of categories) {
    if (!cat.isDirectory() || cat.name.startsWith(".")) continue;
    if (cat.name === "products-and-urls.csv") continue;

    const productPath = path.join(PRODUCTS_DIR, cat.name, productSlug);
    if (fs.existsSync(productPath) && fs.statSync(productPath).isDirectory()) {
      sources.push({ category: cat.name, path: productPath });
    }
  }
  return sources;
}

function main() {
  const dryRun = process.argv.includes("--dry-run");

  if (!fs.existsSync(MOCKUPS_DIR)) {
    console.log("public/editor/mockups/ not found.");
    process.exit(0);
  }

  const syncedSlugs = getSyncedProductSlugs();
  if (syncedSlugs.length === 0) {
    console.log("No synced products found in public/editor/mockups/.");
    process.exit(0);
  }

  const toRemove = [];
  for (const slug of syncedSlugs) {
    const sources = findProductSourcePaths(slug);
    for (const { category, path: p } of sources) {
      toRemove.push({ slug, category, path: p });
    }
  }

  if (toRemove.length === 0) {
    console.log("No matching product folders found in products/.");
    process.exit(0);
  }

  console.log(
    `${dryRun ? "[dry-run] " : ""}Removing ${toRemove.length} product folder(s) from products/:\n`
  );

  for (const { slug, category, path: p } of toRemove) {
    const rel = path.relative(ROOT, p);
    if (dryRun) {
      console.log(`  [would remove] ${rel}`);
    } else {
      fs.rmSync(p, { recursive: true });
      console.log(`  removed ${rel}`);
    }
  }

  console.log(
    `\n${dryRun ? "Dry run. Run without --dry-run to actually delete." : "Done."}`
  );
}

main();
