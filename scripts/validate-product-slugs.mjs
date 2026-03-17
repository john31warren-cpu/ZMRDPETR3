#!/usr/bin/env node
/**
 * Validates slug consistency between:
 * - products/products-and-urls.csv (category, slug, c2o_url)
 * - products/{category}/{slug}/ folder structure
 * - content/products/* (slug in products.ts files)
 *
 * Slug v editoru musí odpovídat složce v products/ a záznamu v content/products/*.
 *
 * Run: node scripts/validate-product-slugs.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT, "products");
const CSV_PATH = path.join(PRODUCTS_DIR, "products-and-urls.csv");
const CONTENT_PRODUCTS = path.join(ROOT, "content", "products");

function parseCsv() {
  if (!fs.existsSync(CSV_PATH)) return [];
  const text = fs.readFileSync(CSV_PATH, "utf-8");
  const lines = text.trim().split("\n");
  if (lines.length < 2) return [];
  const header = lines[0].split(",").map((h) => h.trim());
  const slugIdx = header.indexOf("slug");
  const categoryIdx = header.indexOf("category");
  if (slugIdx < 0 || categoryIdx < 0) return [];

  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(",");
    if (parts.length >= Math.max(slugIdx, categoryIdx) + 1) {
      rows.push({
        category: parts[categoryIdx]?.trim(),
        slug: parts[slugIdx]?.trim(),
      });
    }
  }
  return rows;
}

function getProductsFolderSlugs() {
  if (!fs.existsSync(PRODUCTS_DIR)) return [];
  const result = [];
  const categories = fs.readdirSync(PRODUCTS_DIR).filter((name) => {
    const full = path.join(PRODUCTS_DIR, name);
    return (
      fs.statSync(full).isDirectory() &&
      !name.startsWith(".") &&
      name !== "products-and-urls.csv"
    );
  });
  for (const cat of categories) {
    const catPath = path.join(PRODUCTS_DIR, cat);
    const slugs = fs.readdirSync(catPath).filter((name) => {
      const full = path.join(catPath, name);
      return fs.statSync(full).isDirectory() && !name.startsWith(".");
    });
    for (const slug of slugs) {
      result.push({ category: cat, slug });
    }
  }
  return result;
}

function getContentSlugs() {
  if (!fs.existsSync(CONTENT_PRODUCTS)) return [];
  const result = [];
  const categories = fs.readdirSync(CONTENT_PRODUCTS).filter((name) => {
    const full = path.join(CONTENT_PRODUCTS, name);
    return fs.statSync(full).isDirectory() && !name.startsWith(".");
  });
  for (const cat of categories) {
    const productsFile = path.join(CONTENT_PRODUCTS, cat, "products.ts");
    if (!fs.existsSync(productsFile)) continue;
    const text = fs.readFileSync(productsFile, "utf-8");
    const matches = text.matchAll(/slug:\s*["']([^"']+)["']/g);
    for (const m of matches) {
      result.push({ category: cat, slug: m[1] });
    }
  }
  return result;
}

function main() {
  const csvRows = parseCsv();
  const folderRows = getProductsFolderSlugs();
  const contentRows = getContentSlugs();

  const csvSlugs = new Set(csvRows.map((r) => `${r.category}:${r.slug}`));
  const folderSlugs = new Set(
    folderRows.map((r) => `${r.category}:${r.slug}`)
  );
  const contentSlugs = new Set(
    contentRows.map((r) => `${r.category}:${r.slug}`)
  );

  console.log("=== Product slug validation ===\n");
  console.log(
    `CSV (products-and-urls.csv): ${csvRows.length} products`
  );
  console.log(`Products folder: ${folderRows.length} products`);
  console.log(`Content (products.ts): ${contentRows.length} products\n`);

  const inCsvNotFolder = csvRows.filter(
    (r) => !folderSlugs.has(`${r.category}:${r.slug}`)
  );
  const inFolderNotCsv = folderRows.filter(
    (r) => !csvSlugs.has(`${r.category}:${r.slug}`)
  );
  const inCsvNotContent = csvRows.filter(
    (r) => !contentSlugs.has(`${r.category}:${r.slug}`)
  );
  const inContentNotCsv = contentRows.filter(
    (r) => !csvSlugs.has(`${r.category}:${r.slug}`)
  );
  const inFolderNotContent = folderRows.filter(
    (r) => !contentSlugs.has(`${r.category}:${r.slug}`)
  );
  const inContentNotFolder = contentRows.filter(
    (r) => !folderSlugs.has(`${r.category}:${r.slug}`)
  );

  let hasIssues = false;

  if (inCsvNotFolder.length > 0) {
    hasIssues = true;
    console.log("⚠️  V CSV, ale chybí složka v products/:");
    inCsvNotFolder.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (inFolderNotCsv.length > 0) {
    hasIssues = true;
    console.log("⚠️  Ve složce products/, ale chybí v CSV:");
    inFolderNotCsv.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (inCsvNotContent.length > 0) {
    hasIssues = true;
    console.log("⚠️  V CSV, ale chybí v content/products/*:");
    inCsvNotContent.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (inContentNotCsv.length > 0) {
    hasIssues = true;
    console.log("⚠️  V content/products/*, ale chybí v CSV:");
    inContentNotCsv.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (inFolderNotContent.length > 0) {
    hasIssues = true;
    console.log("⚠️  Ve složce products/, ale chybí v content:");
    inFolderNotContent.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (inContentNotFolder.length > 0) {
    hasIssues = true;
    console.log("⚠️  V content, ale chybí složka v products/:");
    inContentNotFolder.forEach((r) =>
      console.log(`   - ${r.category}/${r.slug}`)
    );
    console.log();
  }

  if (!hasIssues) {
    console.log("✓ Všechny slugy jsou konzistentní.");
  } else {
    console.log(
      "\nPozn.: Některé produkty (např. fruit-of-the-loom-premium-polo) mohou mít"
    );
    console.log(
      "zkrácený slug v editoru a plný slug v katalogu (fruit-of-the-loom-premium-100-cotton-pique-polo)."
    );
    console.log("Viz lib/products/editor-slug-map.ts pro mapování.");
  }
}

main();
