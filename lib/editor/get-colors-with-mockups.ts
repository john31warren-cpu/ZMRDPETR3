/**
 * Server-only: filter colors by mockup file existence.
 * Uses fs – must not be imported by client components.
 */

import "server-only";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { ProductColor } from "content/products/types";
import { getColorHex, sortColorsByShade } from "lib/color-filter";
import { colorSlugToDisplayName, getMockupImagePath } from "./mockups";

/**
 * Get unique color slugs from mockup folder.
 * Scans files matching {colorSlug}_{view}.png (e.g. blue_front.png, heather_grey_back.png).
 */
function listMockupColorSlugs(
  productSlug: string,
  publicDir: string
): string[] {
  const base = join(publicDir, "editor", "mockups", productSlug);
  if (!existsSync(base)) return [];

  const slugs = new Set<string>();
  const files = readdirSync(base, { withFileTypes: true });

  for (const f of files) {
    if (!f.isFile() || !f.name.endsWith(".png")) continue;
    const match = /^(.+)_(?:front|back|left|right)\.png$/.exec(f.name);
    if (match) slugs.add(match[1]!);
  }
  return [...slugs];
}

/**
 * Check if at least {colorSlug}_front.png exists (minimal requirement for a valid color).
 */
function hasFrontMockup(
  productSlug: string,
  colorSlug: string,
  publicDir: string
): boolean {
  const path = join(publicDir, "editor", "mockups", productSlug, `${colorSlug}_front.png`);
  return existsSync(path);
}

/**
 * Get hex for a color name, preferring product.colors when available.
 */
function getHexForColor(
  name: string,
  existingColors?: ProductColor[]
): string {
  const fromProduct = existingColors?.find(
    (c) => c.name.toLowerCase().trim() === name.toLowerCase().trim()
  )?.hex;
  if (fromProduct && fromProduct !== "#808080") return fromProduct;
  return getColorHex(name);
}

/**
 * Get colors from mockup files.
 * A color is valid if at least {colorSlug}_front.png exists.
 * Hex: from product.colors when available, else getColorHex. Image: front mockup for main display.
 */
export function getColorsFromMockups(
  productSlug: string,
  publicDir: string = join(process.cwd(), "public"),
  existingColors?: ProductColor[]
): ProductColor[] {
  const colorSlugs = listMockupColorSlugs(productSlug, publicDir);
  const result: ProductColor[] = [];

  for (const colorSlug of colorSlugs) {
    if (!hasFrontMockup(productSlug, colorSlug, publicDir)) continue;

    const name = colorSlugToDisplayName(colorSlug);
    const hex = getHexForColor(name, existingColors);
    const image = getMockupImagePath(productSlug, colorSlug, "front");

    result.push({ name, hex, image });
  }

  return sortColorsByShade(result);
}

function normalizeForMatch(name: string): string {
  return name.toLowerCase().trim();
}

/**
 * All products: colors from mockups only (filter by mockup existence).
 * Products without mockups: empty colors array.
 *
 * For product page: returns colors with real product images (product.colors[].image),
 * not mockup paths – so users see actual C2O product photos.
 *
 * @returns { colors, colorIndexMap } – effective colors and map filteredIndex → index in product.colors (by name match)
 */
export function getColorsWithMockups(
  productSlug: string,
  _colors: ProductColor[],
  publicDir: string = join(process.cwd(), "public")
): { colors: ProductColor[]; colorIndexMap: number[] } {
  const mockupColors = getColorsFromMockups(
    productSlug,
    publicDir,
    _colors?.length ? _colors : undefined
  );
  const colorIndexMap = mockupColors.map((mc, filteredIdx) => {
    if (!_colors?.length) return filteredIdx;
    const idx = _colors.findIndex(
      (c) => normalizeForMatch(c.name) === normalizeForMatch(mc.name)
    );
    return idx >= 0 ? idx : filteredIdx;
  });
  return {
    colors: mockupColors.map((mc, filteredIdx) => {
      const origIdx = colorIndexMap[filteredIdx];
      const originalColor = _colors?.[origIdx];
      return {
        name: originalColor?.name ?? mc.name,
        hex: originalColor?.hex ?? mc.hex,
        image: originalColor?.image ?? mc.image,
      };
    }),
    colorIndexMap,
  };
}
