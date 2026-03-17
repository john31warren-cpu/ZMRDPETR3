"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CategoryProductGrid from "components/category/CategoryProductGrid";
import type { StaticCatalogProduct } from "content/products/types";
import { sortSizesForFilter } from "lib/size-sort";
import { getColorHex, sortColorsByShade } from "lib/color-filter";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { ColorFilterSelect } from "components/category/ColorFilterSelect";

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string | null;
  onChange: (v: string | null) => void;
  options: string[];
}) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="min-w-[140px] appearance-none rounded-lg border border-neutral-300 bg-white px-4 py-2.5 pr-10 text-sm text-neutral-700 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
      >
        <option value="">{label}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />
    </div>
  );
}

export type ProductListingWithFiltersProps = {
  title: string;
  description?: string;
  /** When provided, renders this instead of title + description (for custom hero/intro) */
  customIntro?: React.ReactNode;
  products: StaticCatalogProduct[];
  /** Map of product slug -> product page URL (serializable, for use in Client Component) */
  productHrefMap: Record<string, string>;
  breadcrumbs?: { label: string; href?: string }[];
  /** When true, use product.image (main.jpg) for grid. Use for categories where mockups are shared across products (e.g. hoodies). */
  useMainImageForGrid?: boolean;
};

export function ProductListingWithFilters({
  title,
  description,
  customIntro,
  products,
  productHrefMap,
  breadcrumbs,
  useMainImageForGrid = false,
}: ProductListingWithFiltersProps) {
  const [colorFilter, setColorFilter] = useState<string | null>(null);
  const [sizeFilter, setSizeFilter] = useState<string | null>(null);
  const [availableWithFilter, setAvailableWithFilter] = useState<string | null>(null);
  const [genderFilter, setGenderFilter] = useState<string | null>(null);
  const [sleeveLengthFilter, setSleeveLengthFilter] = useState<string | null>(null);
  const [fabricTypeFilter, setFabricTypeFilter] = useState<string | null>(null);
  const [fabricWeightFilter, setFabricWeightFilter] = useState<string | null>(null);
  const [nextDayOnly, setNextDayOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>("recommended");

  const { allColors, allSizes } = useMemo(() => {
    const colorMap = new Map<string, string>();
    const sizes = new Set<string>();
    for (const p of products) {
      p.colors?.forEach((c) => {
        if (!colorMap.has(c.name)) colorMap.set(c.name, c.hex);
      });
      p.sizes?.forEach((s) => sizes.add(s));
    }
    const colorsWithHex = Array.from(colorMap.entries()).map(([name, hex]) => ({
      name,
      hex: hex || getColorHex(name),
    }));
    return {
      allColors: sortColorsByShade(colorsWithHex),
      allSizes: sortSizesForFilter(Array.from(sizes)),
    };
  }, [products]);

  const filterByText = (name: string, desc: string | undefined, value: string): boolean => {
    const text = `${name} ${desc ?? ""}`.toLowerCase();
    return text.includes(value.toLowerCase());
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (colorFilter) {
      result = result.filter((p) =>
        p.colors?.some((c) => c.name === colorFilter)
      );
    }
    if (sizeFilter) {
      result = result.filter((p) => p.sizes?.includes(sizeFilter));
    }
    if (availableWithFilter) {
      result = result.filter((p) =>
        filterByText(p.name, p.description, availableWithFilter)
      );
    }
    if (genderFilter) {
      result = result.filter((p) =>
        filterByText(p.name, p.description, genderFilter)
      );
    }
    if (sleeveLengthFilter) {
      result = result.filter((p) =>
        filterByText(p.name, p.description, sleeveLengthFilter)
      );
    }
    if (fabricTypeFilter) {
      result = result.filter((p) =>
        filterByText(p.name, p.description, fabricTypeFilter)
      );
    }
    if (fabricWeightFilter) {
      result = result.filter((p) =>
        filterByText(p.name, p.description, fabricWeightFilter)
      );
    }
    if (nextDayOnly) {
      result = result.filter((p) => p.tag?.toLowerCase().includes("next day") ?? false);
    }

    if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [
    products,
    colorFilter,
    sizeFilter,
    availableWithFilter,
    genderFilter,
    sleeveLengthFilter,
    fabricTypeFilter,
    fabricWeightFilter,
    nextDayOnly,
    sortBy,
  ]);

  const activeFilters = [
    colorFilter && { key: "color", label: colorFilter },
    sizeFilter && { key: "size", label: sizeFilter },
    availableWithFilter && { key: "availableWith", label: availableWithFilter },
    genderFilter && { key: "gender", label: genderFilter },
    sleeveLengthFilter && { key: "sleeveLength", label: sleeveLengthFilter },
    fabricTypeFilter && { key: "fabricType", label: fabricTypeFilter },
    fabricWeightFilter && { key: "fabricWeight", label: fabricWeightFilter },
    nextDayOnly && { key: "nextDay", label: "Next day products" },
  ].filter(Boolean) as { key: string; label: string }[];

  const clearAllFilters = () => {
    setColorFilter(null);
    setSizeFilter(null);
    setAvailableWithFilter(null);
    setGenderFilter(null);
    setSleeveLengthFilter(null);
    setFabricTypeFilter(null);
    setFabricWeightFilter(null);
    setNextDayOnly(false);
  };

  const removeFilter = (key: string) => {
    if (key === "color") setColorFilter(null);
    if (key === "size") setSizeFilter(null);
    if (key === "availableWith") setAvailableWithFilter(null);
    if (key === "gender") setGenderFilter(null);
    if (key === "sleeveLength") setSleeveLengthFilter(null);
    if (key === "fabricType") setFabricTypeFilter(null);
    if (key === "fabricWeight") setFabricWeightFilter(null);
    if (key === "nextDay") setNextDayOnly(false);
  };

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-6">
      {/* Breadcrumbs */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-neutral-600">
            <li>
              <Link href="/" className="transition-colors hover:text-neutral-900">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="text-neutral-400">→</span>
                {crumb.href ? (
                  <Link href={crumb.href} className="transition-colors hover:text-neutral-900">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-neutral-900">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Title & Description or Custom Intro */}
      {customIntro ? (
        customIntro
      ) : (
        <>
          <h1 className="mb-2 text-3xl font-bold text-neutral-900 md:text-4xl">
            {title}
          </h1>
          {description && (
            <p className="mb-8 text-neutral-600 leading-relaxed">{description}</p>
          )}
        </>
      )}

      {/* Filter dropdowns - Row 1 */}
      <div className="mb-4 flex flex-wrap gap-3">
        <FilterSelect
          id="available-with"
          label="Available With"
          value={availableWithFilter}
          onChange={setAvailableWithFilter}
          options={["Print", "Embroidery"]}
        />
        <ColorFilterSelect
          id="color-filter"
          label="Colour Filter"
          value={colorFilter}
          onChange={setColorFilter}
          options={allColors}
        />
        <FilterSelect
          id="size-filter"
          label="Size Filter"
          value={sizeFilter}
          onChange={setSizeFilter}
          options={allSizes}
        />
        <FilterSelect
          id="gender-filter"
          label="Gender"
          value={genderFilter}
          onChange={setGenderFilter}
          options={["Men's", "Women's", "Unisex"]}
        />
        <FilterSelect
          id="sleeve-filter"
          label="Sleeve Length"
          value={sleeveLengthFilter}
          onChange={setSleeveLengthFilter}
          options={["Short Sleeve", "Long Sleeve", "3/4 Sleeve"]}
        />
      </div>

      {/* Filter dropdowns - Row 2 */}
      <div className="mb-6 flex flex-wrap gap-3">
        <FilterSelect
          id="fabric-type-filter"
          label="Fabric Type"
          value={fabricTypeFilter}
          onChange={setFabricTypeFilter}
          options={["Cotton", "Polyester", "Blended", "Fleece", "Acrylic"]}
        />
        <FilterSelect
          id="fabric-weight-filter"
          label="Fabric Weight"
          value={fabricWeightFilter}
          onChange={setFabricWeightFilter}
          options={["Lightweight", "Medium", "Heavyweight"]}
        />
      </div>

      {/* Next day products + Selected filters */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={nextDayOnly}
            onChange={(e) => setNextDayOnly(e.target.checked)}
            className="h-4 w-4 rounded border-neutral-300 text-amber-500 focus:ring-amber-500"
          />
          <span className="text-sm text-neutral-700">Next day products</span>
        </label>
        {(activeFilters.length > 0 || nextDayOnly) && (
          <>
            <span className="text-sm text-neutral-600">Selected Filters:</span>
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-sm font-medium text-amber-600 underline hover:text-amber-700"
            >
              Clear All
            </button>
            {activeFilters.map(({ key, label }) => (
              <span
                key={`${key}-${label}`}
                className="inline-flex items-center gap-1 rounded-full bg-neutral-200 px-3 py-1 text-sm text-neutral-700"
              >
                {label}
                <button
                  type="button"
                  onClick={() => removeFilter(key)}
                  className="rounded-full p-0.5 hover:bg-neutral-300"
                  aria-label={`Remove ${label} filter`}
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            ))}
          </>
        )}
      </div>

      {/* Sort + Product count */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-neutral-600">Sort by:</span>
          <div className="relative">
            <label htmlFor="sort-by" className="sr-only">
              Sort order
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none rounded-lg border border-neutral-300 bg-white px-4 py-2.5 pr-10 text-sm text-neutral-700 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />
          </div>
        </div>
        <p className="text-sm text-neutral-600">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"} found
        </p>
      </div>

      {/* Product grid */}
      <CategoryProductGrid
        products={filteredProducts}
        productBasePath=""
        getProductHref={(p) => productHrefMap[p.slug] ?? "#"}
        showVatInfo={false}
        useMainImageForGrid={useMainImageForGrid}
      />
    </div>
  );
}
