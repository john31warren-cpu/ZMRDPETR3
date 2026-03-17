#!/usr/bin/env node
/**
 * Rename hoodie mockups in products/hoodies/ to the format expected by sync-mockups.
 *
 * Current:  {colorFolder}/front.png, back.png, left.png, right.png
 * Required: {colorFolder}/{productSlug}_{colorSlug}_{view}.png
 *
 * Example:
 *   products/hoodies/gildan-adult-hooded-sweatshirt/indigo-blue/front.png
 *   → products/hoodies/gildan-adult-hooded-sweatshirt/indigo-blue/gildan-adult-hooded-sweatshirt_indigo-blue_front.png
 *
 * Run: node scripts/rename-hoodie-mockups.mjs --dry-run   # preview only
 *      node scripts/rename-hoodie-mockups.mjs            # actual rename
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const HOODIES_DIR = path.join(ROOT, "products", "hoodies");
const VIEWS = ["front", "back", "left", "right"];

function main() {
  const dryRun = process.argv.includes("--dry-run");

  if (!fs.existsSync(HOODIES_DIR)) {
    console.log("products/hoodies/ not found.");
    process.exit(0);
  }

  let renamed = 0;

  const productDirs = fs.readdirSync(HOODIES_DIR, { withFileTypes: true });
  for (const prod of productDirs) {
    if (!prod.isDirectory() || prod.name.startsWith(".")) continue;

    const productSlug = prod.name;
    const productPath = path.join(HOODIES_DIR, productSlug);

    const colorDirs = fs.readdirSync(productPath, { withFileTypes: true });
    for (const col of colorDirs) {
      if (!col.isDirectory() || col.name.startsWith(".")) continue;

      const colorSlug = col.name;
      const colorPath = path.join(productPath, colorSlug);

      for (const view of VIEWS) {
        const oldName = `${view}.png`;
        const newName = `${productSlug}_${colorSlug}_${view}.png`;
        const oldPath = path.join(colorPath, oldName);
        const newPath = path.join(colorPath, newName);

        if (!fs.existsSync(oldPath)) continue;
        if (oldName === newName) continue;

        if (dryRun) {
          console.log(`  [would rename] ${path.relative(ROOT, oldPath)} → ${newName}`);
        } else {
          fs.renameSync(oldPath, newPath);
          console.log(`  renamed ${path.relative(ROOT, oldPath)} → ${newName}`);
        }
        renamed++;
      }
    }
  }

  console.log(
    `\n${dryRun ? "[dry-run] " : ""}${renamed} file(s) ${dryRun ? "would be " : ""}renamed.`
  );
  if (dryRun && renamed > 0) {
    console.log("Run without --dry-run to actually rename.");
  }
}

main();
