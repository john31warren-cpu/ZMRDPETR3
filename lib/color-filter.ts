/**
 * Color filter utilities: basic colors order and hex fallbacks for filter UI.
 */

/** Basic colors shown first in the colour filter (základní barvy). */
export const BASIC_COLORS = [
  "Black",
  "White",
  "Navy",
  "Grey",
  "Charcoal",
  "Blue",
  "Red",
  "Green",
  "Burgundy",
  "Brown",
  "Cream",
  "Orange",
  "Purple",
  "Pink",
  "Yellow",
  "Khaki",
  "Stone",
  "Beige",
] as const;

/**
 * Only these colors get an icon - we have verified hex values.
 * Product data often has #808080 placeholder, so we ignore it and use only our known values.
 */
export const COLORS_WITH_ICON: Record<string, string> = {
  Black: "#000000",
  White: "#FFFFFF",
  "Deep Black": "#0a0a0a",
  "Jet Black": "#0a0a0a",
  Navy: "#1E3A5F",
  Grey: "#808080",
  Charcoal: "#4A4A4A",
  Blue: "#0066CC",
  Red: "#C41E3A",
  Green: "#228B22",
  Burgundy: "#722F37",
  Brown: "#8B4513",
  Cream: "#FFFDD0",
  Orange: "#FF8C00",
  Purple: "#6B2D5C",
  Pink: "#FFB6C1",
  Yellow: "#FFD700",
  Khaki: "#C3B091",
  Stone: "#B8B8A8",
  Beige: "#F5F5DC",
  "Heather Grey": "#9B9B9B",
  "Bottle Green": "#006A4E",
  "Brick Red": "#B22222",
  Royal: "#1E3A8A",
  Maroon: "#800020",
  Lime: "#32CD32",
  "Forest Green": "#228B22",
  "Sky Blue": "#87CEEB",
  Teal: "#008080",
  "Hot Pink": "#FF69B4",
  "Navy Blue": "#1E3A5F",
  // Extended fallbacks for product data placeholders (#808080)
  "Light Blue": "#ADD8E6",
  "French Navy": "#1E3A5F",
  "Classic Red": "#B22222",
  "Bright Royal": "#4169E1",
  "Bright Red": "#B22222",
  "Convoy Grey": "#6B6B6B",
  "Light Oxford": "#B8D4E3",
  "Apple Green": "#8DB600",
  Honey: "#EB9605",
  "Carolina Blue": "#5B9BD5",
  "Oxford Navy": "#1E3A5F",
  "Ash Grey": "#B2BEB5",
  "Sport Grey": "#8D8D8D",
  "Solid Grey": "#8D8D8D",
  "Deep Navy": "#0A1929",
  Sunflower: "#E4D00A",
  Sand: "#C2B280",
  Mocha: "#967969",
  Fuchsia: "#FF00FF",
  Lilac: "#C8A2C8",
  "Light Pink": "#FFB6C1",
  Emerald: "#50C878",
  Sapphire: "#0F52BA",
  "Sapphire Blue": "#0F52BA",
  Indigo: "#4B0082",
  Olive: "#808000",
  "Olive Green": "#6B8E23",
  "Kelly Green": "#4CBB17",
  Mint: "#98FF98",
  Lavender: "#E6E6FA",
  Coral: "#FF7F50",
  Turquoise: "#40E0D0",
  "Dusty Pink": "#DCAE96",
  "Dusty Blue": "#6699CC",
  "Dusty Rose": "#C9A9A6",
  "Dusty Lilac": "#B8A9C9",
  "Dusty Green": "#7A9B76",
  "Dusty Purple": "#796E82",
  "Dusty Grey": "#A8A8A8",
  "Antique Grey": "#8B8378",
  "Graphite Grey": "#4A4A4A",
  "Heather Oatmeal": "#D4C4A8",
  "Heather Navy": "#1E3A5F",
  "Heather Sapphire": "#2E5090",
  "Heather Military Green": "#4A5D23",
  "Heather Haze": "#B8B8A8",
  "Mineral Blue": "#4A6FA5",
  "Urban Grey": "#6B6B6B",
  "Sport Heather": "#9B9B9B",
  "Light Graphite": "#6B6B6B",
  Azure: "#007FFF",
  "Emerald Green": "#50C878",
  "Dark Heather": "#6B6B6B",
  "Dark Navy": "#0A1929",
  "Dark Grey": "#4A4A4A",
  "Dark Chocolate": "#3D2314",
  "Dark Heather Grey": "#6B6B6B",
  "Reflex Blue": "#001489",
  "Midnight Blue": "#191970",
  "Cobalt Blue": "#0047AB",
  "Ocean Blue": "#006994",
  Petrol: "#006666",
  Jade: "#00A86B",
  "Mint Green": "#98FF98",
  Kiwi: "#8EE53F",
  Natural: "#E8DCC4",
  "Off White": "#FAF9F6",
  "Vintage White": "#F5F5DC",
  "Vintage Black": "#1A1A1A",
  "Soft Cream": "#FFFDD0",
  "Soft Pink": "#F4C2C2",
  "Soft Red": "#E84A5F",
  "Maize Yellow": "#F2C649",
  Daisy: "#FFD700",
  Azalea: "#F7CAC9",
  Cardinal: "#C41E3A",
  "Cardinal Red": "#C41E3A",
  "Cherry Red": "#DE3163",
  Blackberry: "#4D0F28",
  Cornsilk: "#FFF8DC",
  Tweed: "#8B7355",
  Violet: "#8F00FF",
  "Yellow Haze": "#E3D68B",
  Sunset: "#FAD6A5",
  "Old Gold": "#CFB53B",
  "Natural Raw": "#C4A574",
  "Heritage Brown": "#6B4423",
  "India Ink Grey": "#3D3D3D",
  "Misty Grey": "#B8B8A8",
  "Misty Jade": "#87D37C",
  Latte: "#C5A582",
  Ochre: "#CC7722",
  Nispero: "#F4D03F",
  "Spectra Yellow": "#F5D033",
  Stargazer: "#39505C",
  "Pool Blue": "#6BB5FF",
  "Mindful Blue": "#4A6FA5",
  "Blue Ice": "#99CCFF",
  "Blue Soul": "#4A6FA5",
  "Lilac Dream": "#C8A2C8",
  "Viva Yellow": "#FFD700",
  Fiesta: "#FF6B35",
  "Cotton Pink": "#F4C2C2",
  "Fraiche Peche": "#F4C2C2",
  "Cool Heather Grey": "#9B9B9B",
  "Eco Heather": "#9B9B9B",
  "Glazed Green": "#7A9B76",
  "Green Bay": "#2E7D32",
  "Purple Love": "#8B008B",
  "Red Brown": "#A52A2A",
  "Sour Green": "#8FBC8F",
  "Melon Green": "#8FBC8F",
  "Hyper Pink": "#FF69B4",
  "Orange Flame": "#FF8C00",
  "Peach Sorbet": "#F4C2C2",
};

const COLOR_HEX_FALLBACK = COLORS_WITH_ICON;

export type ColorWithHex = { name: string; hex: string };

/** Neutral/grey color names – sort with blacks and greys, not by hue. */
const NEUTRAL_NAMES = /\b(black|charcoal|grey|gray|white|smoke|graphite|heather|ash|silver|platinum|steel|storm|shark|moondust|jet|deep\s*black)\b/i;

/** Convert hex to HSL for sorting by shade. */
function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { h: 0, s: 0, l: 0.5 };
  const r = Number.parseInt(result[1]!, 16) / 255;
  const g = Number.parseInt(result[2]!, 16) / 255;
  const b = Number.parseInt(result[3]!, 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return { h: h * 360, s, l };
}

/**
 * Sort colors by shade: neutrals first (black→charcoal→grey→white), then by hue (red→orange→yellow→green→cyan→blue→purple→pink), then by lightness.
 */
export function sortColorsByShade<T extends ColorWithHex>(colors: T[]): T[] {
  return [...colors].sort((a, b) => {
    const isNeutralA = NEUTRAL_NAMES.test(a.name);
    const isNeutralB = NEUTRAL_NAMES.test(b.name);
    if (isNeutralA && isNeutralB) {
      const hslA = hexToHsl(a.hex);
      const hslB = hexToHsl(b.hex);
      return hslA.l - hslB.l;
    }
    if (isNeutralA) return -1;
    if (isNeutralB) return 1;
    const hslA = hexToHsl(a.hex);
    const hslB = hexToHsl(b.hex);
    const greyA = hslA.s < 0.15;
    const greyB = hslB.s < 0.15;
    if (greyA && greyB) return hslA.l - hslB.l;
    if (greyA) return -1;
    if (greyB) return 1;
    const hueDiff = hslA.h - hslB.h;
    if (Math.abs(hueDiff) > 5) return hueDiff;
    return hslA.l - hslB.l;
  });
}

/**
 * Sort colors with basic colors first, then alphabetically.
 */
export function sortColorsWithBasicFirst(
  colors: ColorWithHex[],
  basicOrder: readonly string[] = BASIC_COLORS
): ColorWithHex[] {
  const basicSet = new Set(basicOrder.map((c) => c.toLowerCase()));

  const basic: ColorWithHex[] = [];
  const other: ColorWithHex[] = [];

  for (const name of basicOrder) {
    const key = name.toLowerCase();
    const found = colors.find((c) => c.name.toLowerCase() === key);
    if (found) basic.push(found);
  }

  for (const c of colors) {
    if (!basicSet.has(c.name.toLowerCase())) other.push(c);
  }
  other.sort((a, b) => a.name.localeCompare(b.name));

  return [...basic, ...other];
}

/**
 * Get hex for a color name (for sorting/grouping).
 * Case-insensitive lookup for known colors.
 */
export function getColorHex(name: string, fallback?: string): string {
  if (fallback) return fallback;
  const key = Object.keys(COLOR_HEX_FALLBACK).find(
    (k) => k.toLowerCase() === name.toLowerCase()
  );
  return key ? COLOR_HEX_FALLBACK[key]! : "#808080";
}

/**
 * Returns hex only for colors we show an icon for. Others return null.
 * Case-insensitive match for "Blue" / "blue" etc.
 */
export function getIconHex(name: string): string | null {
  const key = Object.keys(COLORS_WITH_ICON).find(
    (k) => k.toLowerCase() === name.toLowerCase()
  );
  return key ? COLORS_WITH_ICON[key]! : null;
}
