"use client";

import {
  MagnifyingGlassIcon,
  InformationCircleIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useWorkwearCart, type WorkwearCartLine } from "components/cart/workwear-cart-context";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  NAMES_NUMBERS_FONTS,
  NAMES_NUMBERS_TEXT_COLOURS,
  type NamesNumbersFont,
  type NamesNumbersTextColour,
} from "lib/names-numbers-config";

const TABS = [
  { id: "main", label: "Main customisations" },
  { id: "names", label: "Names & Numbers" },
  { id: "labels", label: "Printed Labels" },
  { id: "options", label: "Order options" },
] as const;

const NAMES_ROWS_PER_PAGE = 10;

type Position = {
  code: string;
  name: string;
};

const NAMES_STORAGE_KEY = "names-numbers-state";

/** Default positions for Names & Numbers when API positions are empty. */
const DEFAULT_POSITIONS: Position[] = [
  { code: "9", name: "Top Back" },
  { code: "1", name: "Right Sleeve" },
  { code: "12", name: "Bottom Back" },
  { code: "2", name: "Bottom Right" },
  { code: "3", name: "Right Chest" },
  { code: "4", name: "Centre Chest" },
  { code: "5", name: "Left Chest" },
  { code: "6", name: "Bottom Left" },
  { code: "65", name: "Shoulder Blades" },
  { code: "7", name: "Left Sleeve" },
  { code: "8", name: "Centre Back" },
];

type FontSelectProps = {
  value: string;
  onChange: (font: string) => void;
  options: NamesNumbersFont[];
};

function FontSelect({ value, onChange, options }: FontSelectProps) {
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

  const selectedFont = options.find((f) => f.name === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select font"
        className="flex h-9 min-w-[180px] items-center justify-between rounded border border-neutral-300 bg-white px-3 py-1.5 text-left text-sm text-neutral-900 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
        style={
          selectedFont
            ? { fontFamily: selectedFont.fontFamily }
            : undefined
        }
      >
        <span className="truncate">{selectedFont?.name ?? value}</span>
        <ChevronDownIcon className="ml-2 h-4 w-4 shrink-0 text-neutral-500" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Font options"
          className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full min-w-[200px] overflow-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg"
        >
          {options.map((option) => (
            <button
              key={option.name}
              type="button"
              role="option"
              aria-selected={value === option.name}
              onClick={() => {
                onChange(option.name);
                setOpen(false);
              }}
              className={`flex w-full px-4 py-2 text-left text-sm text-neutral-900 hover:bg-neutral-50 ${
                value === option.name ? "bg-blue-50" : ""
              }`}
              style={{ fontFamily: option.fontFamily }}
            >
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type TextColourSelectProps = {
  value: string;
  onChange: (colour: string) => void;
  options: NamesNumbersTextColour[];
};

function TextColourSelect({ value, onChange, options }: TextColourSelectProps) {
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

  const selectedColour = options.find((c) => c.name === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select text colour"
        className="relative flex h-9 min-w-[180px] items-center gap-2 rounded border border-neutral-300 bg-white px-3 py-1.5 pl-9 text-left text-sm text-neutral-900 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        <span
          className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 shrink-0 rounded border border-neutral-300"
          style={{
            backgroundColor: selectedColour?.hex ?? "#000000",
          }}
        />
        <span className="truncate">{selectedColour?.name ?? value}</span>
        <ChevronDownIcon className="ml-auto h-4 w-4 shrink-0 text-neutral-500" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Text colour options"
          className="absolute left-0 top-full z-50 mt-1 max-h-72 w-full min-w-[200px] overflow-auto rounded-lg border border-neutral-200 bg-white py-1 shadow-lg"
        >
          {options.map((option) => (
            <button
              key={option.name}
              type="button"
              role="option"
              aria-selected={value === option.name}
              onClick={() => {
                onChange(option.name);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-neutral-900 hover:bg-neutral-50 ${
                value === option.name ? "bg-blue-50" : ""
              }`}
            >
              <span
                className="h-4 w-4 shrink-0 rounded border border-neutral-300"
                style={{ backgroundColor: option.hex }}
              />
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type NamesNumbersRowState = {
  positionCode: string;
  printedName: string;
  printedNumber: string;
};

type NamesNumbersState = {
  font: string;
  textColour: string;
  rows: Record<string, NamesNumbersRowState>;
};

function loadNamesState(): NamesNumbersState {
  if (typeof globalThis.window === "undefined") {
    return {
      font: NAMES_NUMBERS_FONTS[0]?.name ?? "Acme",
      textColour: NAMES_NUMBERS_TEXT_COLOURS[0]?.name ?? "Black",
      rows: {},
    };
  }
  try {
    const raw = globalThis.localStorage.getItem(NAMES_STORAGE_KEY);
    if (!raw) return defaultNamesState();
    const parsed = JSON.parse(raw) as NamesNumbersState;
    return {
      font: parsed.font ?? defaultNamesState().font,
      textColour: parsed.textColour ?? defaultNamesState().textColour,
      rows: typeof parsed.rows === "object" ? parsed.rows : {},
    };
  } catch {
    return defaultNamesState();
  }
}

function defaultNamesState(): NamesNumbersState {
  return {
    font: NAMES_NUMBERS_FONTS[0]?.name ?? "Acme",
    textColour: NAMES_NUMBERS_TEXT_COLOURS[0]?.name ?? "Black",
    rows: {},
  };
}

function saveNamesState(state: NamesNumbersState) {
  if (typeof globalThis.window === "undefined") return;
  try {
    globalThis.localStorage.setItem(NAMES_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function expandLinesToRows(lines: WorkwearCartLine[]): Array<{
  productName: string;
  size: string;
  colour: string;
  qty: number;
  lineId: string;
}> {
  const rows: Array<{
    productName: string;
    size: string;
    colour: string;
    qty: number;
    lineId: string;
  }> = [];
  for (const line of lines) {
    const entries = Object.entries(line.sizeBreakdown)
      .filter(([, q]) => q > 0)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
    for (const [size, qty] of entries) {
      rows.push({
        productName: line.productName,
        size,
        colour: line.colorName,
        qty,
        lineId: line.id,
      });
    }
  }
  return rows;
}

/** One row per unit for Names & Numbers (each item gets its own printed name/number). */
function expandLinesToNamesRows(lines: WorkwearCartLine[]): Array<{
  no: number;
  productName: string;
  size: string;
  colour: string;
  lineId: string;
  rowKey: string;
}> {
  const rows: Array<{
    no: number;
    productName: string;
    size: string;
    colour: string;
    lineId: string;
    rowKey: string;
  }> = [];
  let no = 0;
  for (const line of lines) {
    const entries = Object.entries(line.sizeBreakdown)
      .filter(([, q]) => q > 0)
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
    for (const [size, qty] of entries) {
      for (let i = 0; i < qty; i++) {
        no++;
        rows.push({
          no,
          productName: line.productName,
          size,
          colour: line.colorName,
          lineId: line.id,
          rowKey: `${line.id}-${size}-${i}`,
        });
      }
    }
  }
  return rows;
}

type ProductInfo = {
  allowedCustomisations: string[];
};

export function CustomisationsOrderTable({
  positions = [],
  productsBySku = {},
  createLabelHref,
}: {
  positions?: Position[];
  productsBySku?: Record<string, ProductInfo>;
  createLabelHref?: string;
}) {
  const { lines } = useWorkwearCart();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]["id"]>("main");
  const [namesState, setNamesState] = useState<NamesNumbersState>(defaultNamesState);
  const [namesPage, setNamesPage] = useState(1);
  const [namesInfoOpen, setNamesInfoOpen] = useState(false);
  const [labelsInfoOpen, setLabelsInfoOpen] = useState(false);
  const [optionsBagInfoOpen, setOptionsBagInfoOpen] = useState(false);
  const [optionsGiftInfoOpen, setOptionsGiftInfoOpen] = useState(false);
  const [individuallyBagAllItems, setIndividuallyBagAllItems] = useState(false);
  const [hidePricesOnInvoice, setHidePricesOnInvoice] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const namesInfoRef = useRef<HTMLDivElement>(null);
  const labelsInfoRef = useRef<HTMLDivElement>(null);
  const optionsBagInfoRef = useRef<HTMLDivElement>(null);
  const optionsGiftInfoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!namesInfoOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        namesInfoRef.current &&
        !namesInfoRef.current.contains(event.target as Node)
      ) {
        setNamesInfoOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [namesInfoOpen]);

  useEffect(() => {
    if (!labelsInfoOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        labelsInfoRef.current &&
        !labelsInfoRef.current.contains(event.target as Node)
      ) {
        setLabelsInfoOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [labelsInfoOpen]);

  useEffect(() => {
    if (!optionsBagInfoOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        optionsBagInfoRef.current &&
        !optionsBagInfoRef.current.contains(event.target as Node)
      ) {
        setOptionsBagInfoOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [optionsBagInfoOpen]);

  useEffect(() => {
    if (!optionsGiftInfoOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        optionsGiftInfoRef.current &&
        !optionsGiftInfoRef.current.contains(event.target as Node)
      ) {
        setOptionsGiftInfoOpen(false);
      }
    };
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [optionsGiftInfoOpen]);

  useEffect(() => {
    setNamesState(loadNamesState());
  }, []);

  useEffect(() => {
    setNamesPage(1);
    setNamesInfoOpen(false);
    setLabelsInfoOpen(false);
    setOptionsBagInfoOpen(false);
    setOptionsGiftInfoOpen(false);
  }, [activeTab]);

  useEffect(() => {
    if (activeTab === "names") saveNamesState(namesState);
  }, [activeTab, namesState]);

  const rows = expandLinesToRows(lines);
  const namesRows = expandLinesToNamesRows(lines);
  const namesTotalPages = Math.max(
    1,
    Math.ceil(namesRows.length / NAMES_ROWS_PER_PAGE)
  );
  const paginatedNamesRows = namesRows.slice(
    (namesPage - 1) * NAMES_ROWS_PER_PAGE,
    namesPage * NAMES_ROWS_PER_PAGE
  );

  const defaultPosition: Position =
    positions.length > 0 ? positions[0]! : DEFAULT_POSITIONS[0]!;
  const positionOptions =
    positions.length > 0 ? positions : DEFAULT_POSITIONS;

  const getRowState = useCallback(
    (rowKey: string): NamesNumbersRowState => {
      const r = namesState.rows[rowKey];
      return (
        r ?? {
          positionCode: defaultPosition.code,
          printedName: "",
          printedNumber: "",
        }
      );
    },
    [namesState.rows, defaultPosition.code]
  );

  const setRowState = useCallback(
    (rowKey: string, updates: Partial<NamesNumbersRowState>) => {
      setNamesState((prev) => ({
        ...prev,
        rows: {
          ...prev.rows,
          [rowKey]: { ...getRowState(rowKey), ...updates },
        },
      }));
    },
    [getRowState]
  );

  const applyPositionToAll = useCallback(
    (positionCode: string) => {
      setNamesState((prev) => {
        const next = { ...prev, rows: { ...prev.rows } };
        for (const r of namesRows) {
          next.rows[r.rowKey] = {
            ...getRowState(r.rowKey),
            positionCode,
          };
        }
        return next;
      });
    },
    [namesRows, getRowState]
  );

  const clearAllNames = useCallback(() => {
    setNamesState(defaultNamesState());
  }, []);

  if (lines.length === 0) return null;

  return (
    <div
      data-tour="advanced-options"
      className="mt-8 rounded-lg border border-neutral-200 bg-white"
    >
      <div className="flex border-b border-neutral-200">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-b-2 border-amber-500 text-amber-600"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "names" ? (
        <div className="relative p-4">
          <div ref={namesInfoRef} className="absolute right-4 top-4">
            <button
              type="button"
              aria-label="More information about Names and Numbers"
              onClick={() => setNamesInfoOpen((o) => !o)}
              className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            >
              <InformationCircleIcon className="h-8 w-8" />
            </button>
            {namesInfoOpen && (
              <div className="absolute right-0 top-full z-50 mt-1 w-80 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
              <h3 className="text-sm font-semibold text-neutral-900">
                Names and Numbers
              </h3>
              <ul className="mt-2 space-y-2 text-xs text-neutral-700">
                <li>
                  Press save to be able to preview your names and numbers.
                </li>
                <li>
                  Do not remove items from your basket or sign out or you may
                  lose your progress.
                </li>
                <li>
                  Names & numbers are charged at{" "}
                  <span className="font-semibold text-blue-600">£3.00</span> each,
                  or{" "}
                  <span className="font-semibold text-blue-600">£6.00</span> per
                  item if you have both a name and a number.
                </li>
                <li>
                  Names and numbers are printed using high quality vinyl.
                  Embroidery is not available.
                </li>
              </ul>
            </div>
            )}
          </div>
          <div className="mb-4 flex flex-wrap items-start gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-600">Font</label>
              <FontSelect
                value={namesState.font}
                onChange={(font) =>
                  setNamesState((prev) => ({ ...prev, font }))
                }
                options={NAMES_NUMBERS_FONTS}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-neutral-600">
                Text Colour
              </label>
              <TextColourSelect
                value={namesState.textColour}
                onChange={(textColour) =>
                  setNamesState((prev) => ({ ...prev, textColour }))
                }
                options={NAMES_NUMBERS_TEXT_COLOURS}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-xs font-medium uppercase tracking-wide text-neutral-600">
                  <th className="p-3">No.</th>
                  <th className="p-3">Product</th>
                  <th className="p-3">Size</th>
                  <th className="p-3">Colour</th>
                  <th className="p-3">Position</th>
                  <th className="p-3">Printed Name</th>
                  <th className="p-3">Printed Number</th>
                </tr>
              </thead>
              <tbody>
                {paginatedNamesRows.map((row) => {
                  const state = getRowState(row.rowKey);
                  const positionName =
                    positionOptions.find((p) => p.code === state.positionCode)
                      ?.name ?? state.positionCode;
                  return (
                    <tr
                      key={row.rowKey}
                      className="border-b border-neutral-100 last:border-b-0"
                    >
                      <td className="p-3 text-sm text-neutral-700">{row.no}</td>
                      <td className="p-3 text-sm text-neutral-900">
                        {row.productName}
                      </td>
                      <td className="p-3 text-sm text-neutral-700">
                        {row.size}
                      </td>
                      <td className="p-3 text-sm text-neutral-700">
                        {row.colour}
                      </td>
                      <td className="p-3">
                        <div className="flex flex-col gap-0.5">
                          <select
                            value={state.positionCode}
                            onChange={(e) =>
                              setRowState(row.rowKey, {
                                positionCode: e.target.value,
                              })
                            }
                            className="rounded border border-neutral-300 bg-white px-2 py-1.5 text-sm text-neutral-900"
                          >
                            {positionOptions.map((p) => (
                              <option key={p.code} value={p.code}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                          {row.no === 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                applyPositionToAll(state.positionCode)
                              }
                              className="w-fit text-left text-xs font-medium text-amber-600 hover:text-amber-700"
                            >
                              Apply to all
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={state.printedName}
                          onChange={(e) =>
                            setRowState(row.rowKey, {
                              printedName: e.target.value,
                            })
                          }
                          placeholder="Name"
                          className="w-full min-w-[80px] rounded border border-neutral-300 px-2 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          value={state.printedNumber}
                          onChange={(e) =>
                            setRowState(row.rowKey, {
                              printedNumber: e.target.value,
                            })
                          }
                          placeholder="Number"
                          className="w-full min-w-[80px] rounded border border-neutral-300 px-2 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {namesTotalPages > 1 && (
            <div className="mt-3 flex items-center justify-center gap-1">
              {Array.from({ length: namesTotalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setNamesPage(page)}
                    className={`flex h-8 w-8 items-center justify-center rounded text-sm font-medium transition-colors ${
                      namesPage === page
                        ? "bg-amber-500 text-white"
                        : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>
          )}

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={clearAllNames}
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
            >
              Clear All
            </button>
            <button
              type="button"
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              SAVE
            </button>
          </div>
        </div>
      ) : activeTab === "labels" ? (
        <div className="p-4">
          <div className="relative mb-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
            <div ref={labelsInfoRef} className="absolute right-3 top-3">
              <button
                type="button"
                aria-label="More information about Printed Labels"
                onClick={() => setLabelsInfoOpen((o) => !o)}
                className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              >
                <InformationCircleIcon className="h-5 w-5" />
              </button>
              {labelsInfoOpen && (
                <div className="absolute right-0 top-full z-50 mt-1 w-96 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
                <h3 className="text-base font-bold text-neutral-900">
                  Printed Labels
                </h3>
                <div className="mt-3 space-y-3 text-sm text-neutral-700">
                  <p>
                    We can print your label in the inside back position of
                    selected garments. Although we&apos;re not able to remove
                    the manufacturer label on your behalf, printed labels offer a
                    great way to brand your clothing.
                  </p>
                  <p>
                    There is no set up charge for this service, just a{" "}
                    <span className="font-semibold text-blue-600">£2.00</span>{" "}
                    charge per printed label. If you remove items from your
                    basket or sign out after selecting products below, your
                    printed label options will be lost and you will have to
                    repeat the process.
                  </p>
                  <p>
                    Any single colour customisation up to a maximum of 12cm can
                    be used as a label print.
                  </p>
                </div>
              </div>
            )}
            </div>
            <p className="pr-8 text-sm text-neutral-700">
              You have no customisations suitable for use as a printed label.
              Only single colour prints with a maximum width of 12cm can be
              used.
            </p>
            {createLabelHref && (
              <Link
                href={createLabelHref}
                className="mt-2 inline-block text-sm font-medium text-blue-600 underline hover:text-blue-700"
              >
                Click here to create a suitable customisation
              </Link>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-xs font-medium uppercase tracking-wide text-neutral-600">
                  <th className="p-3">Product name</th>
                  <th className="p-3">Size</th>
                  <th className="p-3">Colour</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3">
                    <span className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        disabled
                        className="h-4 w-4 rounded border-neutral-300"
                        aria-label="Select all"
                      />
                      Select
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const labelsAllowed = false;
                  return (
                    <tr
                      key={`${row.lineId}-${row.size}-${i}`}
                      className="border-b border-neutral-100 last:border-b-0"
                    >
                      <td className="p-3 text-sm text-neutral-900">
                        {row.productName}
                      </td>
                      <td className="p-3 text-sm text-neutral-700">
                        {row.size}
                      </td>
                      <td className="p-3 text-sm text-neutral-700">
                        {row.colour}
                      </td>
                      <td className="p-3 text-sm text-neutral-700">
                        {row.qty}
                      </td>
                      <td className="p-3">
                        {labelsAllowed ? (
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-neutral-300"
                            aria-label={`Select printed label for ${row.productName}`}
                          />
                        ) : (
                          <span className="block rounded bg-neutral-100 px-2 py-1.5 text-xs text-neutral-600">
                            Printed labels are not allowed on this item
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              SAVE
            </button>
          </div>
        </div>
      ) : activeTab === "options" ? (
        <div className="p-4">
          <div className="space-y-6">
            {/* Individually bag all items */}
            <div className="flex flex-wrap items-center gap-2">
              <div ref={optionsBagInfoRef} className="relative">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={individuallyBagAllItems}
                    onChange={(e) => setIndividuallyBagAllItems(e.target.checked)}
                    className="h-4 w-4 rounded border-neutral-300"
                  />
                  <span className="text-sm text-neutral-900">
                    Individually bag all items £0.53 per item
                  </span>
                </label>
                <button
                  type="button"
                  aria-label="More information about individual bagging"
                  onClick={() => setOptionsBagInfoOpen((o) => !o)}
                  className="ml-1 inline-flex rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
                >
                  <InformationCircleIcon className="h-5 w-5" />
                </button>
                {optionsBagInfoOpen && (
                  <div className="absolute left-0 top-full z-50 mt-1 w-80 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
                    <p className="text-sm text-neutral-700">
                      By default, items are sent without packaging other than
                      the outer delivery bag or box. You can optionally choose to
                      have items individually bagged at a cost of{" "}
                      <span className="font-semibold">£0.53</span> per item.
                      While items are dispatched together, each individual item
                      will be supplied in a clear poly bag.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Gift purchase */}
            <div>
              <div ref={optionsGiftInfoRef} className="relative inline-flex items-center gap-2">
                <h3 className="text-sm font-bold text-neutral-900">
                  Gift purchase?
                </h3>
                <button
                  type="button"
                  aria-label="More information about gift options"
                  onClick={() => setOptionsGiftInfoOpen((o) => !o)}
                  className="rounded-full p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
                >
                  <InformationCircleIcon className="h-5 w-5" />
                </button>
                {optionsGiftInfoOpen && (
                  <div className="absolute left-0 top-full z-50 mt-1 w-96 rounded-lg border border-neutral-200 bg-white p-4 shadow-lg">
                    <p className="text-sm text-neutral-700">
                      Clothes2order offers two <span className="font-semibold">FREE</span> gift
                      options for all orders. You can select to not show any
                      prices on the printed invoice supplied with your order.
                      You&apos;ll still be able to print a full invoice from your
                      account if required. You can also add a custom gift message
                      (maximum of 250 characters) to the printed invoice
                      supplied in your order package.
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-3 space-y-3 pl-0">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={hidePricesOnInvoice}
                    onChange={(e) => setHidePricesOnInvoice(e.target.checked)}
                    className="h-4 w-4 rounded border-neutral-300"
                  />
                  <span className="text-sm text-neutral-900">
                    Hide prices on invoice
                  </span>
                </label>
                <div>
                  <label className="block text-sm font-medium text-neutral-900">
                    Personal gift message
                  </label>
                  <input
                    type="text"
                    value={giftMessage}
                    onChange={(e) => setGiftMessage(e.target.value)}
                    maxLength={250}
                    placeholder=""
                    className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              SAVE
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50 text-left text-xs font-medium uppercase tracking-wide text-neutral-600">
                <th className="p-3">Product name</th>
                <th className="p-3">Size</th>
                <th className="p-3">Colour</th>
                <th className="p-3">Qty</th>
                <th className="w-12 p-3"></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={`${row.lineId}-${row.size}-${i}`}
                  className="border-b border-neutral-100 last:border-b-0"
                >
                  <td className="p-3 text-sm text-neutral-900">
                    {row.productName}
                  </td>
                  <td className="p-3 text-sm text-neutral-700">{row.size}</td>
                  <td className="p-3 text-sm text-neutral-700">{row.colour}</td>
                  <td className="p-3 text-sm text-neutral-700">{row.qty}</td>
                  <td className="p-3">
                    <button
                      type="button"
                      aria-label="View details"
                      className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
                    >
                      <MagnifyingGlassIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
