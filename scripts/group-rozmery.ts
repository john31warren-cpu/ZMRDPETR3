/**
 * Seskupí rozmery.txt: produkty se stejnými pozicemi (stejná procenta) dohromady.
 * Odstraní duplikáty, zmenší soubor.
 *
 * Struktura vstupu: název produktu nahoře, vše pod ním (right chest, <div>...) patří tomuto produktu.
 * Více produktů pod sebou = mají stejné rozměry (poznámky v závorce např. "nema bottom right").
 */

import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const POSITION_TO_CODE: Record<string, string> = {
  "bottom right": "2",
  "right chest": "3",
  "centre chest": "4",
  "left chest": "5",
  "bottom left": "6",
  "left sleeve": "7",
  "centre back": "8",
  "top back": "9",
  "bottom back": "12",
  "shoulder blades": "65",
  "right sleeve": "1",
  "left collar tip": "59",
  "right collar tip": "60",
};

/** Parsuje "bottom right (2)" → { pos: "bottom right", code: "2" } */
function parsePositionLine(t: string): { pos: string; code: string } | null {
  const m = t.match(/^(.+?)\s*\((\d+)\)\s*$/);
  if (m) return { pos: m[1].trim(), code: m[2] };
  if (POSITION_TO_CODE[t.toLowerCase()]) return { pos: t, code: POSITION_TO_CODE[t.toLowerCase()] };
  return null;
}

function isPosition(t: string): boolean {
  return parsePositionLine(t) !== null || POSITION_TO_CODE[t.toLowerCase()] !== undefined;
}

function parseHtml(html: string): { left: number; top: number; width: number } | null {
  const leftMatch = html.match(/left:\s*([\d.]+)%/);
  const topMatch = html.match(/top:\s*([\d.]+)%/);
  const widthMatch = html.match(/width:\s*([\d.]+)%/);
  if (!leftMatch || !topMatch || !widthMatch) return null;
  return {
    left: parseFloat(leftMatch[1]),
    top: parseFloat(topMatch[1]),
    width: parseFloat(widthMatch[1]),
  };
}

type Placement = { pos: string; code: string; left: number; top: number; width: number };

type Block = { products: string[]; placements: Placement[] };

function main() {
  const inputPath = join(process.cwd(), "rozmery.txt");
  const lines = readFileSync(inputPath, "utf-8").split("\n");

  const blocks: Block[] = [];
  let current: Block = { products: [], placements: [] };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line?.trim() ?? "";

    if (t === "") continue;

    if (t.startsWith("<div")) {
      const prevLine = lines[i - 1]?.trim() ?? "";
      const parsed = parsePositionLine(prevLine);
      const posName = parsed?.pos ?? prevLine.replace(/\s*\(\d+\)\s*$/, "").trim();
      const code = parsed?.code ?? POSITION_TO_CODE[posName.toLowerCase()] ?? "?";
      const p = parseHtml(line);
      if (p) current.placements.push({ pos: posName, code, ...p });
      continue;
    }

    if (isPosition(t)) continue;

    // řádky # slug: a hlavičkové instrukce ignorujeme
    if (t.startsWith("# slug:")) continue;
    if (t.startsWith("# ") && /ROZMĚRY|Formát|pnpm|vlož|zkopíruj/i.test(t)) continue;

    // produkt (# Název produktu)
    if (current.placements.length > 0) {
      blocks.push(current);
      current = { products: [], placements: [] };
    }
    if (t.startsWith("# ")) current.products.push(t.slice(2).trim());
  }
  if (current.placements.length > 0) blocks.push(current);

  const sig = (b: Block) =>
    b.placements
      .map((p) => `${p.pos}:${p.left.toFixed(2)},${p.top.toFixed(2)},${p.width.toFixed(2)}`)
      .sort()
      .join("|");

  const bySig = new Map<string, Block>();
  for (const b of blocks) {
    const key = sig(b);
    const existing = bySig.get(key);
    if (existing) {
      existing.products.push(...b.products);
    } else {
      bySig.set(key, { products: [...b.products], placements: b.placements });
    }
  }

  const out: string[] = [];
  for (const [, b] of bySig) {
    const products = [...new Set(b.products)].join(", ");
    out.push(`# ${products}`);
    out.push("");
    for (const p of b.placements) {
      out.push(`${p.pos} (${p.code}): ${p.left.toFixed(2)}%, ${p.top.toFixed(2)}%, ${p.width.toFixed(2)}%`);
    }
    out.push("");
    out.push("");
  }

  writeFileSync(inputPath, out.join("\n").trimEnd() + "\n", "utf-8");
  console.log("Seskupeno:", blocks.length, "bloků →", bySig.size, "unikátních sad");
}

main();
