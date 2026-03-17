"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { getIconHex } from "lib/color-filter";
import type { ColorWithHex } from "lib/color-filter";

type ColorFilterSelectProps = {
  id: string;
  label: string;
  value: string | null;
  onChange: (v: string | null) => void;
  options: ColorWithHex[];
};

export function ColorFilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: ColorFilterSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  const selectedOption = options.find((o) => o.name === value);
  const selectedIconHex = selectedOption ? getIconHex(selectedOption.name) : null;

  return (
    <div ref={ref} className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <button
        type="button"
        id={id}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={label}
        className="flex min-w-[140px] items-center justify-between gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 pr-10 text-left text-sm text-neutral-700 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {selectedOption ? (
            <>
              {selectedIconHex && (
                <span
                  className="h-4 w-4 shrink-0 rounded border border-neutral-300"
                  style={{ backgroundColor: selectedIconHex }}
                  aria-hidden
                />
              )}
              {selectedOption.name}
            </>
          ) : (
            label
          )}
        </span>
        <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 shrink-0 text-neutral-500" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full min-w-[200px] overflow-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg"
        >
          <button
            type="button"
            role="option"
            aria-selected={!value}
            onClick={() => {
              onChange(null);
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
          >
            <span className="h-4 w-4 shrink-0 rounded border border-transparent" />
            {label}
          </button>
          {options.map((opt) => {
            const iconHex = getIconHex(opt.name);
            return (
              <button
                key={opt.name}
                type="button"
                role="option"
                aria-selected={value === opt.name}
                onClick={() => {
                  onChange(opt.name);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
              >
                {iconHex ? (
                  <span
                    className="h-4 w-4 shrink-0 rounded border border-neutral-300"
                    style={{ backgroundColor: iconHex }}
                    aria-hidden
                  />
                ) : (
                  <span className="h-4 w-4 shrink-0" aria-hidden />
                )}
                {opt.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
