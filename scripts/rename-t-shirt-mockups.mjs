#!/usr/bin/env node
/**
 * Rename t-shirt mockups in products/t-shirts/ to the format expected by sync-mockups.
 *
 * Current:  {colorFolder}/front.png, back.png, left.png, right.png
 * Required: {colorFolder}/{productSlug}_{colorSlug}_{view}.png
 *
 * Example:
 *   products/t-shirts/gildan-mens-ring-spun-softstyle-t-shirt/black/front.png
 *   → products/t-shirts/gildan-mens-ring-spun-softstyle-t-shirt/black/gildan-mens-ring-spun-softstyle-t-shirt_black_front.png
 *
 * Run: node scripts/rename-t-shirt-mockups.mjs --dry-run   # preview only
 *      node scripts/rename-t-shirt-mockups.mjs            # actual rename
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const T_SHIRTS_DIR = path.join(ROOT, "products", "t-shirts");
const VIEWS = ["front", "back", "left", "right"];

function main() {
  const dryRun = process.argv.includes("--dry-run");

  if (!fs.existsSync(T_SHIRTS_DIR)) {
    console.log("products/t-shirts/ not found.");
    process.exit(0);
  }

  let renamed = 0;

  const productDirs = fs.readdirSync(T_SHIRTS_DIR, { withFileTypes: true });
  for (const prod of productDirs) {
    if (!prod.isDirectory() || prod.name.startsWith(".")) continue;

    const productSlug = prod.name;
    const productPath = path.join(T_SHIRTS_DIR, productSlug);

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
          console.log(
            `  [would rename] ${path.relative(ROOT, oldPath)} → ${newName}`
          );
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
