/**
 * Převádí HTML z rozmery.txt z pixelů na procenta (kontejner 250×250 px).
 * Odstraňuje data-testid, bis_skin_checked, class.
 * Výstup: čisté HTML použitelné v relativně pozicovaném mockup kontejneru.
 */

import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const CONTAINER_SIZE = 250;

function toPercent(px: number): number {
  return Math.round((px / CONTAINER_SIZE) * 10000) / 10000;
}

function convertBlock(html: string): string {
  // Extract: top, left from outer div; width from inner img
  const topMatch = html.match(/top:\s*([\d.]+)px/);
  const leftMatch = html.match(/left:\s*([\d.]+)px/);
  const widthMatch = html.match(/style="width:\s*([\d.]+)px/);

  const top = topMatch ? parseFloat(topMatch[1]) : 0;
  const left = leftMatch ? parseFloat(leftMatch[1]) : 0;
  const width = widthMatch ? parseFloat(widthMatch[1]) : 50;

  const xPercent = toPercent(left);
  const yPercent = toPercent(top);
  const sizePercent = toPercent(width);

  return `<div style="position: absolute; left: ${(xPercent * 100).toFixed(4)}%; top: ${(yPercent * 100).toFixed(4)}%; width: ${(sizePercent * 100).toFixed(4)}%; height: ${(sizePercent * 100).toFixed(4)}%;"><div></div></div>`;
}

function main() {
  const root = join(process.cwd());
  const inputPath = join(root, "rozmery.txt");
  const content = readFileSync(inputPath, "utf-8");

  const lines = content.split("\n");
  const output: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    output.push(line);

    // Check if next line is HTML (starts with <div)
    const nextLine = lines[i + 1];
    if (nextLine?.trim().startsWith("<div")) {
      i++;
      const html = lines[i];
      if (html) {
        output.push(convertBlock(html));
      }
    }
    i++;
  }

  writeFileSync(inputPath, output.join("\n"), "utf-8");
  console.log("Converted rozmery.txt");
}

main();
