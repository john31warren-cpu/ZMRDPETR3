/**
 * Mockup image paths: public/editor/mockups/{productSlug}/{colorSlug}_{view}.png
 * Views: front, back, left, right.
 * Color slug: lowercase, spaces → underscore (e.g. heather_grey, bottle_green).
 */

export type MockupView = "front" | "back" | "left" | "right";

/**
 * Convert color slug to display name (e.g. heather_grey → Heather Grey, bottle_green → Bottle Green).
 * Capitalize each word, underscore → space.
 */
export function colorSlugToDisplayName(colorSlug: string): string {
  if (!colorSlug?.trim()) return "";
  return colorSlug
    .trim()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/** Normalize color name to slug for mockup file naming (e.g. "Heather Grey" → "heather_grey", "Black/Purple" → "black_purple"). */
export function toColorSlug(color: string | undefined): string {
  const slug =
    color
      ?.toLowerCase()
      .trim()
      .replaceAll("/", "_")
      .replaceAll(/\s+/g, "_") ?? "";
  return slug || "white";
}

/** URL path for a product mockup image (e.g. /editor/mockups/fruit-of-the-loom-premium-polo/white_front.png). */
export function getMockupImagePath(
  productSlug: string,
  colorSlug: string,
  view: MockupView
): string {
  return `/editor/mockups/${productSlug}/${colorSlug}_${view}.png`;
}
