"use client";

import { getSlotStates, type BuildState } from "lib/editor/build-state";
import Link from "next/link";
import { useEffect, useState } from "react";

type Position = {
  code: string;
  name: string;
  maxPrintWidthCm?: number;
  maxEmbroideryWidthCm?: number;
};

function getPositionName(code: string, positions: Position[]): string {
  const pos = positions.find((p) => p.code === code);
  return pos?.name ?? code;
}

type EditorCustomisationSlotsProps = {
  lineIdOrSku: string;
  sku: string;
  productSlug: string;
  color: string;
  positions: Position[];
  slotHrefs: [string, string, string, string, string, string];
  expanded?: boolean;
  onExpand?: () => void;
};

export function EditorCustomisationSlots({
  lineIdOrSku,
  positions,
  slotHrefs,
  sku: _sku,
  productSlug: _productSlug,
  color: _color,
  expanded = false,
  onExpand,
}: EditorCustomisationSlotsProps) {
  const [slotStates, setSlotStates] = useState<Record<number, BuildState | null>>({});

  useEffect(() => {
    if (lineIdOrSku) {
      setSlotStates(getSlotStates(lineIdOrSku));
    } else {
      setSlotStates({});
    }
  }, [lineIdOrSku]);

  if (!lineIdOrSku) return null;

  const visibleSlots = expanded ? [1, 2, 3, 4, 5, 6] : [1, 2, 3];
  const slots = visibleSlots.map((slot) => ({
    slot,
    state: slotStates[slot] ?? null,
  }));

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {slots.map(({ slot, state }) => {
        const hasData = !!(
          state?.step2 &&
          state?.step3 &&
          (state?.step4?.previewPng || state?.step4?.previewPngUrl)
        );
        return (
          <Link
            key={slot}
            href={slotHrefs[slot - 1] ?? "#"}
            data-tour={slot === 1 ? "slot-1" : undefined}
            className={`flex min-h-[72px] flex-col overflow-hidden rounded border text-left transition-colors ${
              hasData
                ? "border-teal-600 bg-teal-50/50 hover:border-teal-700 hover:bg-teal-50"
                : "border-dashed border-neutral-300 bg-neutral-50 hover:border-neutral-400 hover:bg-neutral-100"
            }`}
          >
            {hasData ? (
              <>
                <div className="flex flex-1 flex-col p-1.5">
                  {state!.step4?.previewPngUrl || state!.step4?.previewPng ? (
                    <div className="relative mb-1 aspect-square w-full overflow-hidden rounded border border-neutral-200 bg-white">
                      <img
                        src={
                          state!.step4.previewPngUrl ?? state!.step4.previewPng
                        }
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="mb-1 flex aspect-square w-full items-center justify-center rounded border border-neutral-200 bg-white">
                      <span className="text-sm font-bold text-neutral-400">
                        🖼
                      </span>
                    </div>
                  )}
                  <p className="truncate text-[10px] font-medium text-neutral-700">
                    {getPositionName(state!.step3!, positions)}
                  </p>
                  <p className="truncate text-[9px] text-neutral-500 capitalize">
                    {state!.step2}
                  </p>
                </div>
                <div className="border-t border-neutral-200 px-1.5 py-0.5">
                  <span className="text-[10px] font-medium text-teal-600">
                    Edit
                  </span>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-2 text-center">
                <span className="mb-0.5 text-base font-bold text-teal-600">
                  +{slot}
                </span>
                <span className="text-[10px] font-medium text-neutral-700">
                  Add
                </span>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}
