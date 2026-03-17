export type BuildState = {
  step2?: "print" | "print_1colour" | "embroidery";
  step3?: string; // positionCode
  step4?: {
    originalDataUrl?: string;
    originalFileName?: string;
    /** Base64 data URL – legacy, prefer previewPngUrl */
    previewPng?: string;
    /** URL from Supabase Storage – used when uploaded */
    previewPngUrl?: string;
    previewPngWidth?: number;
    previewPngHeight?: number;
  };
  step5?: { widthCm: number; customisationName?: string };
  /** DB record id from editor_slot_designs */
  designId?: string;
};

/**
 * @param lineIdOrSku - lineId (cart line id) for per-line edit, or sku for backward compat
 */
export function getSlotState(
  lineIdOrSku: string,
  slot: string
): BuildState | null {
  if (globalThis.window === undefined) return null;
  const validSlots = ["1", "2", "3", "4", "5", "6"];
  if (!validSlots.includes(slot)) return null;
  try {
    const key = `editor-build-${lineIdOrSku}-${slot}`;
    const stored = globalThis.window.localStorage.getItem(key);
    if (!stored) return null;
    const state = JSON.parse(stored) as BuildState;
    const hasPreview =
      state?.step4?.previewPng || state?.step4?.previewPngUrl;
    if (state?.step2 && state?.step3 && hasPreview) {
      return state;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * @param lineIdOrSku - lineId (cart line id) for per-line edit, or sku for backward compat
 */
export function getSlotStates(
  lineIdOrSku: string
): Record<number, BuildState | null> {
  if (globalThis.window === undefined) return {};
  const result: Record<number, BuildState | null> = {};
  for (const slot of [1, 2, 3, 4, 5, 6]) {
    try {
      const key = `editor-build-${lineIdOrSku}-${slot}`;
      const stored = globalThis.window.localStorage.getItem(key);
      const state: BuildState | null = stored
        ? (JSON.parse(stored) as BuildState)
        : null;
      const hasPreview =
        state?.step4?.previewPng || state?.step4?.previewPngUrl;
      if (state?.step2 && state?.step3 && !hasPreview) {
        globalThis.window.localStorage.removeItem(key);
        result[slot] = null;
      } else {
        result[slot] = state;
      }
    } catch {
      result[slot] = null;
    }
  }
  return result;
}
