#!/usr/bin/env node
/**
 * Sync mockups from products/ to public/editor/mockups/
 *
 * Source: products/{category}/{product-slug}/{colorSlug}/{productSlug}_{colorSlug}_{view}.png
 * Target: public/editor/mockups/{productSlug}/{colorSlug}_{view}.png
 *
 * Color slug normalization: lowercase, spaces/hyphens → underscores (e.g. heather-grey → heather_grey)
 * Views: front, back, left, right
 *
 * Run: node scripts/sync-mockups-to-editor.mjs
 *      node scripts/sync-mockups-to-editor.mjs --dry-run  # preview only
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PRODUCTS_DIR = path.join(ROOT, "products");
const MOCKUPS_DIR = path.join(ROOT, "public", "editor", "mockups");
const VIEWS = ["front", "back", "left", "right"];

/** Normalize color folder/name to editor colorSlug: lowercase, spaces and hyphens → underscores */
function toColorSlug(str) {
  if (!str) return "white";
  return str
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "_")
    .replace(/^_|_$/g, "") || "white";
}

/**
 * Check if filename matches {productSlug}_{colorSlug}_{view}.png
 * Handles both hyphen and underscore in colorSlug (e.g. heather-grey vs heather_grey)
 */
function parseMockupFilename(filename, productSlug, colorFolder) {
  const ext = path.extname(filename);
  if (ext.toLowerCase() !== ".png") return null;

  const base = path.basename(filename, ext);
  // Must end with _front, _back, _left, or _right
  for (const view of VIEWS) {
    const suffix = `_${view}`;
    if (!base.endsWith(suffix)) continue;
    const middle = base.slice(0, -suffix.length);
    // middle should be productSlug_colorSlug (productSlug has hyphens, no underscores)
    if (!middle.startsWith(productSlug + "_")) continue;
    return view;
  }
  return null;
}

function syncMockups(dryRun = false) {
  if (!fs.existsSync(PRODUCTS_DIR)) {
    console.error("products/ directory not found");
    process.exit(1);
  }

  let copied = 0;
  let skipped = 0;

  const categories = fs.readdirSync(PRODUCTS_DIR).filter((name) => {
    const full = path.join(PRODUCTS_DIR, name);
    return fs.statSync(full).isDirectory() && !name.startsWith(".");
  });

  for (const category of categories) {
    const categoryPath = path.join(PRODUCTS_DIR, category);
    const productDirs = fs.readdirSync(categoryPath).filter((name) => {
      const full = path.join(categoryPath, name);
      return fs.statSync(full).isDirectory() && !name.startsWith(".");
    });

    for (const productSlug of productDirs) {
      const productPath = path.join(categoryPath, productSlug);
      const colorDirs = fs.readdirSync(productPath).filter((name) => {
        const full = path.join(productPath, name);
        return fs.statSync(full).isDirectory() && !name.startsWith(".");
      });

      for (const colorFolder of colorDirs) {
        const colorPath = path.join(productPath, colorFolder);
        const colorSlug = toColorSlug(colorFolder);

        const files = fs.readdirSync(colorPath).filter((f) =>
          f.endsWith(".png")
        );

        for (const file of files) {
          const view = parseMockupFilename(file, productSlug, colorFolder);
          if (!view) {
            skipped++;
            continue;
          }

          const src = path.join(colorPath, file);
          const destDir = path.join(MOCKUPS_DIR, productSlug);
          const destFile = `${colorSlug}_${view}.png`;
          const dest = path.join(destDir, destFile);

          if (!dryRun) {
            fs.mkdirSync(destDir, { recursive: true });
            fs.copyFileSync(src, dest);
          }
          console.log(
            (dryRun ? "[dry] " : "") +
              `${path.relative(ROOT, src)} → ${path.relative(ROOT, dest)}`
          );
          copied++;
        }
      }
    }
  }

  console.log(`\nDone. ${copied} files ${dryRun ? "would be " : ""}copied, ${skipped} skipped (wrong naming).`);
}

const dryRun = process.argv.includes("--dry-run");
syncMockups(dryRun);
