/**
 * Size ordering for filter dropdowns.
 * Order: XXS, XS, S, M, L, XL, XXL, 3XL–8XL, One Size, then waist sizes (26", 28", …), then other.
 */

const LETTER_SIZE_ORDER = [
  "XXS",
  "2XS",
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "2XL",
  "3XL",
  "4XL",
  "5XL",
  "6XL",
  "One Size",
  "7XL",
  "8XL",
  "XXXL",
];

function getSizeSortKey(size: string): { type: "letter"; idx: number } | { type: "waist"; num: number; suffix: string } | { type: "numeric"; num: number } | { type: "other"; raw: string } {
  const letterIdx = LETTER_SIZE_ORDER.indexOf(size);
  if (letterIdx >= 0) {
    return { type: "letter", idx: letterIdx };
  }

  // Waist-style: "28", "28 R", "30 L", "26"", etc.
  const waistMatch = size.match(/^(\d+(?:\.\d+)?)\s*"?\s*(.*)$/);
  if (waistMatch && waistMatch[1] != null) {
    const num = parseFloat(waistMatch[1]);
    const suffix = (waistMatch[2] ?? "").trim();
    return { type: "waist", num, suffix };
  }

  // Pure numeric: "6", "8", "10.5"
  const num = parseFloat(size);
  if (!Number.isNaN(num)) {
    return { type: "numeric", num };
  }

  return { type: "other", raw: size };
}

/**
 * Sort sizes for display in filter dropdowns.
 * Letter sizes (XXS–8XL, One Size) first, then waist sizes (26", 28", …), then other.
 */
export function sortSizesForFilter(sizes: string[]): string[] {
  const typeOrder = { letter: 0, waist: 1, numeric: 2, other: 3 };

  return [...sizes].sort((a, b) => {
    const keyA = getSizeSortKey(a);
    const keyB = getSizeSortKey(b);

    if (typeOrder[keyA.type] !== typeOrder[keyB.type]) {
      return typeOrder[keyA.type] - typeOrder[keyB.type];
    }

    if (keyA.type === "letter" && keyB.type === "letter") {
      return keyA.idx - keyB.idx;
    }
    if (keyA.type === "waist" && keyB.type === "waist") {
      if (keyA.num !== keyB.num) return keyA.num - keyB.num;
      return keyA.suffix.localeCompare(keyB.suffix);
    }
    if (keyA.type === "numeric" && keyB.type === "numeric") {
      return keyA.num - keyB.num;
    }

    return a.localeCompare(b);
  });
}
