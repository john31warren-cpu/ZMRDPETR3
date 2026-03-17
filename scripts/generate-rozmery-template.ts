/**
 * Generuje šablonu rozmery.txt – každý produkt má JEN pozice z C2O (Allowed Positions).
 * Načítá C2O products feed, mapuje produkty na allowed positions, výstup jen ty pozice.
 *
 * Postup: 1) vlož HTML pod pozice  2) pnpm convert-rozmery  3) pnpm group-rozmery  4) pnpm generate-polo-placements
 */

import { createReadStream, existsSync, writeFileSync } from "fs";
import { join } from "path";
import { createInterface } from "readline";
import { poloShirtsProducts } from "../content/products/polo-shirts/products";

/** C2O position code → [position name, code] pro polo-relevantní pozice */
const CODE_TO_POSITION: Record<string, [string, string]> = {
  "1": ["right sleeve", "1"],
  "2": ["bottom right", "2"],
  "3": ["right chest", "3"],
  "4": ["centre chest", "4"],
  "5": ["left chest", "5"],
  "6": ["bottom left", "6"],
  "7": ["left sleeve", "7"],
  "8": ["centre back", "8"],
  "9": ["top back", "9"],
  "12": ["bottom back", "12"],
  "59": ["left collar tip", "59"],
  "60": ["right collar tip", "60"],
  "65": ["shoulder blades", "65"],
};

/** C2O product name → catalog slug (pro mapování) */
const NAME_TO_SLUG: Record<string, string> = {
  "Russell Pique Polo Shirt": "russell-pique-polo-shirt",
  "Russell Men's 100% Cotton Polo": "russell-pique-polo-shirt",
  "Russell Ladies Pique Polo": "russell-ladies-pique-polo",
  "Uneek Polo Shirt Ladies": "uneek-polo-shirt-ladies",
  "Asquith & Fox Women's Polo Shirt": "russell-ladies-pique-polo",
  "Fruit Of The Loom Lady-Fit 65/35 Polo": "uneek-polo-shirt-ladies",
  "Fruit of the Loom Long Sleeve Pique Polo Shirt": "fruit-of-the-loom-long-sleeve-pique-polo-shirt",
  "Russell Polo Sweatshirt": "russell-polo-sweatshirt",
  "Fruit of the Loom Mens Polycotton Polo Shirt": "fruit-of-the-loom-mens-polycotton-polo-shirt",
  "Regatta Men's Pro 50/50 Pique Polo Shirt": "regatta-mens-pro-50-50-pique-polo-shirt",
  "Fruit of the Loom Poly Cotton Heavy Polo Shirt": "fruit-of-the-loom-mens-polycotton-polo-shirt",
  "Fruit Of The Loom Premium 100% Cotton Pique Polo": "fruit-of-the-loom-premium-100-cotton-pique-polo",
  "Uneek Polo Shirt Classic Pique": "uneek-polo-shirt-classic-pique",
  "Pro RTX Polo Shirt": "pro-rtx-polo-shirt",
  "Uneek Polo Shirt Jersey": "uneek-polo-shirt-jersey",
  "Pro RTX Long Sleeve Polo": "pro-rtx-long-sleeve-polo",
  "Uneek Long Sleeve Pique Polo": "uneek-long-sleeve-pique-polo",
  "Premier Contrast Coolchecker Polo Shirt": "premier-contrast-coolchecker-polo-shirt",
  "Premier Coolchecker Pique Polo": "premier-coolchecker-pique-polo",
  "Premier Coolchecker Stud Pique Polo Shirt": "premier-coolchecker-stud-pique-polo-shirt",
  "Premier Ladies Coolchecker Pique Polo": "premier-ladies-coolchecker-pique-polo",
  "Premier Women's Coolchecker Plus Pique Polo Shirt": "premier-womens-coolchecker-plus-pique-polo-shirt",
};

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') inQuotes = !inQuotes;
    else if (inQuotes) current += c;
    else if (c === ",") {
      out.push(current.trim().replace(/^"|"$/g, ""));
      current = "";
    } else current += c;
  }
  out.push(current.trim().replace(/^"|"$/g, ""));
  return out;
}

function parseProductsCsv(lines: string[]): Map<string, string[]> {
  const header = parseCsvLine(lines[0] ?? "");
  const productNameIdx = header.findIndex((c) => /product\s*name/i.test(c?.trim() ?? ""));
  const allowedPositionsIdx = header.findIndex((c) => /allowed\s*positions/i.test(c?.trim() ?? ""));
  const pnCol = productNameIdx >= 0 ? productNameIdx : 0;
  const apCol = allowedPositionsIdx >= 0 ? allowedPositionsIdx : 11;

  const map = new Map<string, string[]>();
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line?.trim()) continue;
    const cols = parseCsvLine(line);
    const productName = (cols[pnCol] ?? "").trim();
    const ap = (cols[apCol] ?? "").trim();
    if (!productName || map.has(productName)) continue;
    const codes = ap.split(";").map((c) => c.trim()).filter(Boolean);
    map.set(productName, codes);
  }
  return map;
}

async function fetchProductAllowedPositions(): Promise<Map<string, string[]>> {
  const localPath = join(process.cwd(), "products (1).csv");
  if (existsSync(localPath)) {
    const lines: string[] = [];
    const rl = createInterface({
      input: createReadStream(localPath, { encoding: "utf-8" }),
      crlfDelay: Infinity,
    });
    for await (const line of rl) lines.push(line);
    return parseProductsCsv(lines);
  }

  const url =
    process.env.C2O_STOCK_FEED_URL ?? "https://c2ostock.s3.amazonaws.com/products.csv";
  const pid = process.env.C2O_STOCK_FEED_PID ?? "2810";
  const fullUrl = `${url}?pid=${pid}`;

  const res = await fetch(fullUrl, { headers: { "Cache-Control": "no-store" } });
  if (!res.ok) {
    console.warn("Nelze stáhnout C2O products CSV, použijí se výchozí polo pozice jako fallback.");
    return new Map();
  }

  const text = await res.text();
  return parseProductsCsv(text.split(/\r?\n/));
}

async function main() {
  const allowedByProduct = await fetchProductAllowedPositions();

  const lines: string[] = [];
  lines.push("# ROZMĚRY – vlož HTML pod každou pozici (zkopíruj z C2O preview 250×250 px)");
  lines.push("# Každý produkt má JEN pozice z C2O (Allowed Positions). Formát: outer div top/left v px, inner img width v px.");
  lines.push("# Postup: 1) vlož HTML  2) pnpm convert-rozmery  3) pnpm group-rozmery  4) pnpm generate-polo-placements");
  lines.push("");

  let fallbackCount = 0;

  for (const product of poloShirtsProducts) {
    lines.push(`# ${product.name}`);
    lines.push(`# slug: ${product.slug}`);
    lines.push("");

    // Najdi allowed positions – zkus product.name, pak C2O názvy které mapují na tento slug
    let codes: string[] | undefined;
    codes = allowedByProduct.get(product.name);
    if (!codes && allowedByProduct.size > 0) {
      for (const [c2oName, slug] of Object.entries(NAME_TO_SLUG)) {
        if (slug === product.slug) {
          codes = allowedByProduct.get(c2oName);
          if (codes) break;
        }
      }
    }

    if (!codes || codes.length === 0) {
      codes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "12", "65"];
      fallbackCount++;
    }

    // Jen polo-relevantní pozice, v pořadí jak jsou v C2O
    const positions: [string, string][] = [];
    for (const code of codes) {
      const entry = CODE_TO_POSITION[code];
      if (entry) positions.push(entry);
    }

    for (const [pos, code] of positions) {
      lines.push(`${pos} (${code})`);
      lines.push("");
    }

    lines.push("");
  }

  const path = join(process.cwd(), "rozmery.txt");
  writeFileSync(path, lines.join("\n"), "utf-8");
  console.log("Vygenerováno:", path);
  console.log("Produktů:", poloShirtsProducts.length);
  if (fallbackCount > 0) {
    console.warn(`${fallbackCount} produktů nenalezeno v C2O – použity výchozí pozice`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
