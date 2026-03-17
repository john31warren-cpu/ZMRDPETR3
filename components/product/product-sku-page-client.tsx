"use client";

type ProductSkuPageClientProps = {
  productName: string;
  sku: string;
  imageUrl: string;
};

export function ProductSkuPageClient({
  productName,
  sku,
  imageUrl,
}: ProductSkuPageClientProps) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-lg border border-neutral-200 bg-white p-6">
        <h1 className="mb-2 text-xl font-semibold">{productName}</h1>
        <p className="mb-4 text-sm text-neutral-500">SKU: {sku}</p>
        {imageUrl && (
          <div className="relative mb-6 aspect-square overflow-hidden rounded border border-neutral-200">
            <img
              src={imageUrl}
              alt={productName}
              className="h-full w-full object-contain"
            />
          </div>
        )}
      </div>
    </div>
  );
}
