"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useState } from "react";
import {
  PRODUCT_TYPE_SIZE_GUIDES,
  SIZES,
} from "content/size-guides/product-types";
import type { ProductForSelect } from "content/products/category-registry";
import type { ProductTypeSizeGuide } from "content/size-guides/types";

type SizeGuidesContentProps = {
  products: ProductForSelect[];
};

const POLO_SHIRT_ALT =
  "Polo shirt size guide: how to measure chest size (A) horizontally under the arms and garment length (B) from collar to hem for accurate custom polo shirt sizing";

const T_SHIRT_ALT =
  "Men's t-shirt size guide: diagram showing chest measurement (A) and body length (B) for custom printed t-shirt sizing and fit";

function PoloShirtIllustration({
  labels,
}: {
  labels: { key: string; label: string }[];
}) {
  return (
    <figure className="relative mx-auto max-w-[640px]">
      <Image
        src="/images/size-guide-polo-shirt.png"
        alt={POLO_SHIRT_ALT}
        width={640}
        height={800}
        className="w-full object-contain"
      />
    </figure>
  );
}

function TShirtIllustration({
  labels,
}: {
  labels: { key: string; label: string }[];
}) {
  return (
    <figure className="relative mx-auto max-w-[640px]">
      <Image
        src="/images/size-guide-t-shirt.png"
        alt={T_SHIRT_ALT}
        width={640}
        height={800}
        className="w-full object-contain"
      />
    </figure>
  );
}

function ProductIllustration({
  guide,
}: {
  guide: ProductTypeSizeGuide;
}) {
  if (guide.illustration === "t-shirt") {
    return <TShirtIllustration labels={guide.measurementLabels} />;
  }
  return <PoloShirtIllustration labels={guide.measurementLabels} />;
}

export default function SizeGuidesContent({ products }: SizeGuidesContentProps) {
  const [selectedProduct, setSelectedProduct] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");
  const [useCm, setUseCm] = useState(false);

  const guide = PRODUCT_TYPE_SIZE_GUIDES.find((g) => g.id === selectedType);
  const selectedProductData = selectedProduct
    ? products.find(
        (p) => `${p.category}/${p.slug}` === selectedProduct
      )
    : null;

  const handleProductSelect = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setSelectedProduct(e.target.value);
    },
    []
  );

  const handleTypeSelect = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedType(e.target.value);
  }, []);

  return (
    <div className="space-y-12">
      {/* How to find size information */}
      <section>
        <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
          How to find size information
        </h2>
        <p className="text-neutral-600">
          Detailed size information is available on each product page below the
          colour and size selection. Click the &quot;Size Information&quot; tab
          to display the results.
        </p>
      </section>

      {/* All size charts by product */}
      <section>
        <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
          All size charts by product
        </h2>
        <select
          value={selectedProduct}
          onChange={handleProductSelect}
          className="mb-4 w-full max-w-md rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-neutral-900 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
          aria-label="Select a product"
        >
          <option value="">- Please select -</option>
          {products.map((p) => (
            <option key={`${p.category}/${p.slug}`} value={`${p.category}/${p.slug}`}>
              {p.sku} {p.name}
            </option>
          ))}
        </select>
        {!selectedProduct ? (
          <p className="text-neutral-600">
            No size information is available for this product.{" "}
            <Link
              href="/all-products"
              className="text-amber-600 underline underline-offset-2 hover:text-amber-500"
            >
              Click here to purchase now
            </Link>
          </p>
        ) : selectedProductData ? (
          <div className="space-y-4">
            <p className="font-medium text-neutral-900">
              {selectedProductData.sku} {selectedProductData.name}
            </p>
            {selectedProductData.sizingTableHtml ? (
              <>
                <div
                  className="prose prose-sm max-w-none overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4 prose-table:border prose-th:border prose-td:border prose-th:bg-neutral-100 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2 prose-th:text-neutral-900 prose-td:text-neutral-700"
                  dangerouslySetInnerHTML={{
                    __html: selectedProductData.sizingTableHtml,
                  }}
                />
                <p className="text-neutral-600">
                  <Link
                    href={`/product/${selectedProductData.category}/${selectedProductData.slug}`}
                    className="text-amber-600 underline underline-offset-2 hover:text-amber-500"
                  >
                    Click here to purchase the {selectedProductData.name} now
                  </Link>
                </p>
              </>
            ) : (
              <p className="text-neutral-600">
                No size chart available for this product.{" "}
                <Link
                  href={`/product/${selectedProductData.category}/${selectedProductData.slug}`}
                  className="text-amber-600 underline underline-offset-2 hover:text-amber-500"
                >
                  View product
                </Link>
              </p>
            )}
          </div>
        ) : null}
      </section>

      {/* Sizing by Product Type */}
      <section>
        <h2 className="mb-4 text-xl font-bold uppercase tracking-wide text-neutral-900">
          Sizing by Product Type
        </h2>
        <div className="mb-6 flex flex-col gap-4">
          <button
            type="button"
            onClick={() => setUseCm((v) => !v)}
            className="w-fit text-sm text-amber-600 underline underline-offset-2 hover:text-amber-500"
          >
            Change measurements to {useCm ? "inches" : "cm"}
          </button>
          <select
            value={selectedType}
            onChange={handleTypeSelect}
            className="w-full max-w-md rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-neutral-900 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
            aria-label="Select product type"
          >
          <option value="">- Please select -</option>
          {PRODUCT_TYPE_SIZE_GUIDES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
          </select>
        </div>

        {guide && (
          <>
            <div className="mb-10 rounded-xl border border-neutral-200 bg-neutral-50/50 py-10">
              <ProductIllustration guide={guide} />
            </div>

            <div className="mb-10">
              <h3 className="mb-2 text-lg font-semibold text-neutral-900">
                {guide.measureInstruction.title}
              </h3>
              <p className="text-neutral-600">
                {guide.measureInstruction.text}
              </p>
            </div>

            {/* Measurement tables */}
            <div className="space-y-8">
              {guide.tables.map((table) => {
                const displayRows =
                  useCm && table.rowsCm ? table.rowsCm : table.rows;
                const displaySizes = guide.sizes ?? SIZES;
                return (
                  <div key={table.title} className="overflow-x-auto">
                    <h4 className="mb-3 text-base font-semibold text-neutral-900">
                      {useCm && table.titleCm ? table.titleCm : table.title}
                    </h4>
                    <table className="w-full min-w-[500px] border-collapse border border-neutral-200 text-sm">
                      <thead>
                        <tr className="bg-neutral-100">
                          <th className="border border-neutral-200 px-3 py-2 text-left font-semibold text-neutral-900">
                            Size
                          </th>
                          {displaySizes.map((size) => (
                            <th
                              key={size}
                              className="border border-neutral-200 px-3 py-2 text-center font-semibold text-neutral-900"
                            >
                              {size}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {displayRows.map((row) => (
                          <tr key={row.brand}>
                            <td className="border border-neutral-200 px-3 py-2 font-medium text-neutral-800">
                              {row.brand}
                            </td>
                            {row.values.map((val, i) => (
                              <td
                                key={i}
                                className="border border-neutral-200 px-3 py-2 text-center text-neutral-700"
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
