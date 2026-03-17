"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CategoryProductGrid from "components/category/CategoryProductGrid";
import { CATEGORY_DISPLAY_NAMES } from "content/products/category-registry";
import type { SectorCategoryCard } from "content/sectors/sector-config";
import type { StaticCatalogProduct } from "content/products/types";
import { sortSizesForFilter } from "lib/size-sort";
import { getColorHex, sortColorsByShade } from "lib/color-filter";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { ColorFilterSelect } from "components/category/ColorFilterSelect";

type SectorProductPageProps = {
  sectorLabel: string;
  sectorSlug: string;
  /** Optional custom page title (e.g. "Custom Healthcare Uniforms"). Falls back to "Personalised {sectorLabel} Workwear". */
  pageTitle?: string;
  products: (StaticCatalogProduct & { categorySlug: string })[];
  productHrefMap: Record<string, string>;
  introText: string;
  categorySlugs: string[];
  categoryCards?: SectorCategoryCard[] | null;
};

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

const CATEGORY_IMAGES: Record<string, string> = {
  "hi-vis": "/categories/hi_vis_categories.webp",
  workwear: "/construction-workwear-camberley.png",
  womens: "/construction-workwear-camberley.png",
  jackets: "/categories/jacket_categories.webp",
  trousers: "/categories/sportswear_categories.webp",
  ppe: "/hi-vis-workwear-camberley-construction.png",
  "polo-shirts": "/categories/polo_shirt_categories.webp",
  // Healthcare sector – relevant images for healthcare context
  tunics: "/healthcare-workwear-camberley.png",
  scrubs: "/healthcare-workwear-camberley.png",
  chefs: "/healthcare-workwear-camberley.png",
  tabards: "/healthcare-workwear-camberley.png",
  healthcare: "/healthcare-workwear-camberley.png",
};

/** Sector-specific image overrides. When viewing a sector, these override CATEGORY_IMAGES for that context. */
const SECTOR_IMAGE_OVERRIDES: Record<string, Record<string, string>> = {
  healthcare: {
    womens: "/healthcare-workwear-camberley.png",
    workwear: "/healthcare-workwear-camberley.png",
  },
};

/** Force override – takes precedence over product images. Use for specific product images. */
const SECTOR_IMAGE_FORCE: Record<string, Record<string, string>> = {
  healthcare: {
    workwear: "/products/tunics/work-in-style-philip-male-healthcare-tunic/main.jpg",
  },
};

function getCardKey(card: { slug: string; displayLabel: string; nameFilter?: string }): string {
  return "nameFilter" in card && card.nameFilter ? `${card.slug}:${card.nameFilter}` : card.slug;
}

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

export function SectorProductPage({
  sectorLabel,
  sectorSlug,
  pageTitle,
  products,
  productHrefMap,
  introText,
  categorySlugs,
  categoryCards,
}: SectorProductPageProps) {
  const cards = categoryCards ?? categorySlugs.map((slug) => ({ slug, displayLabel: CATEGORY_DISPLAY_NAMES[slug] ?? slug }));

  const [selectedCardKey, setSelectedCardKey] = useState<string | null>(null);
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

  /** Map each card to a product image – first matching product per category. */
  const cardProductImages = useMemo(() => {
    const map = new Map<string, string>();
    for (const card of cards) {
      const cardKey = getCardKey(card);
      let matches = products.filter((p) => p.categorySlug === card.slug);
      const nameFilter = "nameFilter" in card ? (card as SectorCategoryCard).nameFilter : undefined;
      if (nameFilter) {
        const re = new RegExp(nameFilter, "i");
        matches = matches.filter((p) => re.test(p.name));
      }
      const first = matches.find((p) => p.image);
      if (first?.image) map.set(cardKey, first.image);
    }
    return map;
  }, [products, cards]);

  const filterByText = (name: string, desc: string | undefined, value: string): boolean => {
    const text = `${name} ${desc ?? ""}`.toLowerCase();
    return text.includes(value.toLowerCase());
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCardKey) {
      const card = cards.find((c) => getCardKey(c) === selectedCardKey);
      if (card) {
        result = result.filter((p) => p.categorySlug === card.slug);
        const nameFilter = "nameFilter" in card ? (card as SectorCategoryCard).nameFilter : undefined;
        if (nameFilter) {
          const re = new RegExp(nameFilter, "i");
          result = result.filter((p) => re.test(p.name));
        }
      }
    }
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
    selectedCardKey,
    cards,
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
    setSelectedCardKey(null);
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

  const productList = filteredProducts.map(({ categorySlug, ...p }) => p);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-6">
      {/* Breadcrumbs, Heading & Intro */}
      <div className="mb-8 flex flex-col items-center text-center">
        <nav aria-label="Breadcrumb" className="mb-6 w-full self-start">
          <ol className="flex items-center gap-2 text-sm text-neutral-600">
            <li>
              <Link href="/" className="transition-colors hover:text-neutral-900">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <span className="text-neutral-400">→</span>
            </li>
            <li className="font-medium text-neutral-900">
              {sectorLabel}
            </li>
          </ol>
        </nav>

        <h1 className="mb-4 text-3xl font-bold text-amber-500 md:text-4xl">
          {pageTitle ?? `Personalised ${sectorLabel} Workwear`}
        </h1>
      </div>

      <p className="mb-8 w-full text-left text-neutral-600 leading-relaxed whitespace-pre-line">
        {introText}
      </p>

      {/* Category cards row */}
      <div className="mb-8 overflow-x-auto pb-2">
        <div className="flex gap-4 min-w-max">
          {cards.map((card) => {
            const cardKey = getCardKey(card);
            const forceImage = sectorSlug ? SECTOR_IMAGE_FORCE[sectorSlug]?.[card.slug] : undefined;
            const productImage = cardProductImages.get(cardKey);
            const fallbackImage =
              (sectorSlug ? SECTOR_IMAGE_OVERRIDES[sectorSlug]?.[card.slug] : undefined) ??
              CATEGORY_IMAGES[card.slug];
            const image = forceImage ?? productImage ?? fallbackImage;
            const isActive = selectedCardKey === cardKey;
            return (
              <button
                key={cardKey}
                type="button"
                onClick={() => setSelectedCardKey(isActive ? null : cardKey)}
                className={`flex flex-col items-center gap-3 rounded-xl border-2 bg-neutral-50 px-4 py-4 transition-all hover:border-amber-200 hover:bg-amber-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                  isActive
                    ? "border-amber-500 bg-amber-50 shadow-sm"
                    : "border-neutral-200"
                }`}
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white shadow-inner md:h-24 md:w-24">
                  {image ? (
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-neutral-200 to-neutral-300" />
                  )}
                </div>
                <span className="max-w-[100px] text-center text-xs font-semibold text-neutral-900 md:text-sm">
                  {card.displayLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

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
          {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
        </p>
      </div>

      {/* Product grid */}
      <CategoryProductGrid
        products={productList}
        productBasePath=""
        getProductHref={(p) => productHrefMap[p.slug] ?? "#"}
        showVatInfo={false}
      />
    </div>
  );
}
