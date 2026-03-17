"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { InformationCircleIcon } from "@heroicons/react/24/outline";

const USAGE_RIGHTS_TEXT =
  "Tick this box to confirm that you have the legal right to have any image or text you upload printed or embroidered on garments.";

export function UsageRightsInfo() {
  return (
    <Popover className="relative inline">
      <PopoverButton
        type="button"
        className="inline-flex items-center justify-center rounded-full p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 focus:outline-none focus:ring-2 focus:ring-amber-400"
        aria-label="Usage rights information"
      >
        <InformationCircleIcon className="h-5 w-5" />
      </PopoverButton>
      <PopoverPanel
        anchor="bottom"
        className="z-50 max-w-xs rounded-lg border border-neutral-200 bg-white p-3 text-sm text-neutral-700 shadow-lg"
      >
        {USAGE_RIGHTS_TEXT}
      </PopoverPanel>
    </Popover>
  );
}
