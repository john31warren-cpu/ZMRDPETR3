"use client";

import { TrashIcon } from "@heroicons/react/24/outline";
import { useCartOpen } from "components/cart/cart-open-context";
import { useWorkwearCart } from "components/cart/workwear-cart-context";
import { TemplateMockupPreview } from "components/profile/template-mockup-preview";
import { getRepresentativeSku } from "content/products/get-representative-sku";
import type { StaticCatalogProduct } from "content/products/types";
import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type DesignInTemplate = {
  slot: number;
  position_code: string;
  customisation_type: string;
  previewUrl?: string | null;
  widthCm?: number;
  build_state?: Record<string, unknown>;
};

type TemplateItem = {
  id: string;
  productSlug: string;
  sku: string;
  colorName: string;
  name: string | null;
  previewUrl: string | null;
  slotCount: number;
  designs: DesignInTemplate[];
  createdAt: string;
};

export function MyDesignsPageClient() {
  const router = useRouter();
  const { addLine, lines } = useWorkwearCart();
  const { openCart } = useCartOpen();
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/editor/start");
        return;
      }
      setAccessToken(session.access_token);
    });
  }, [router]);

  const fetchTemplates = useCallback(() => {
    if (!accessToken) return;
    fetch("/api/user/templates", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load templates");
        return res.json();
      })
      .then((data) => {
        setTemplates(data.templates ?? []);
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load templates");
      })
      .finally(() => setLoading(false));
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) return;
    fetchTemplates();
  }, [accessToken, fetchTemplates]);

  const handleDelete = useCallback(
    async (templateId: string) => {
      if (
        !accessToken ||
        !window.confirm("Delete this design? This cannot be undone.")
      ) {
        return;
      }
      const res = await fetch(`/api/user/templates/${templateId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      if (res.ok) {
        setTemplates((prev) => prev.filter((t) => t.id !== templateId));
      } else {
        setError("Failed to delete design");
      }
    },
    [accessToken]
  );

  const handleAddToCart = useCallback(
    async (t: TemplateItem) => {
      if (addingId) return;
      setAddingId(t.id);
      try {
        const productRes = await fetch(
          `/api/products/slug/${encodeURIComponent(t.productSlug)}`
        );
        if (!productRes.ok) {
          setError("Product not found");
          return;
        }
        const product = (await productRes.json()) as StaticCatalogProduct;
        const colorIndex =
          product.colors?.findIndex(
            (c) => c.name.toLowerCase() === t.colorName.toLowerCase()
          ) ?? 0;
        const effectiveColorIndex = colorIndex >= 0 ? colorIndex : 0;
        const sizes = product.sizes ?? ["S", "M", "L", "XL"];
        const defaultSize = sizes.find((s) => s === "M") ?? sizes[0] ?? "M";
        const sizeBreakdown: Record<string, number> = Object.fromEntries(
          sizes.map((s) => [s, s === defaultSize ? 1 : 0])
        );
        const representativeSku = getRepresentativeSku(
          product,
          effectiveColorIndex,
          sizeBreakdown
        );
        const image =
          product.colors?.[effectiveColorIndex]?.image ?? product.image;

        addLine(
          {
            productSlug: product.slug,
            productName: product.name,
            colorName: t.colorName,
            colorIndex: effectiveColorIndex,
            sizeBreakdown,
            unitPrice: product.price,
            currency: product.currency,
            representativeSku,
            image,
          },
          (lineId) => {
            if (typeof globalThis.window !== "undefined" && t.designs?.length) {
              for (const d of t.designs) {
                const buildState = d.build_state ?? {};
                const state = {
                  step2: buildState.step2,
                  step3: buildState.step3,
                  step4: d.previewUrl
                    ? {
                        previewPngUrl: d.previewUrl,
                        previewPngWidth: (buildState.step4 as { previewPngWidth?: number })?.previewPngWidth,
                        previewPngHeight: (buildState.step4 as { previewPngHeight?: number })?.previewPngHeight,
                        originalFileName: (buildState.step4 as { originalFileName?: string })?.originalFileName,
                      }
                    : undefined,
                  step5: {
                    widthCm: d.widthCm ?? 10,
                    customisationName: (buildState.step5 as { customisationName?: string })?.customisationName,
                  },
                };
                globalThis.localStorage.setItem(
                  `editor-build-${lineId}-${d.slot}`,
                  JSON.stringify(state)
                );
              }
            }
            openCart();
            const params = new URLSearchParams();
            params.set("lineId", lineId);
            params.set("sku", t.sku);
            params.set("productSlug", t.productSlug);
            params.set("color", t.colorName);
            router.push(`/editor/customisations?${params.toString()}`);
          }
        );
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to add to cart");
      } finally {
        setAddingId(null);
      }
    },
    [addLine, openCart, router, addingId]
  );

  const isInCart = useCallback(
    (t: TemplateItem) =>
      lines.some(
        (l) =>
          l.productSlug === t.productSlug &&
          l.colorName.toLowerCase() === t.colorName.toLowerCase()
      ),
    [lines]
  );

  if (!accessToken && !error) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">My Designs</h1>
      {templates.length === 0 ? (
        <p className="text-neutral-600">
          You have no saved templates yet. Add designs to your product slots on
          the Customisations page, then click &quot;Save my edit&quot; to add it
          here.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t) => (
            <div
              key={t.id}
              className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden rounded-t-lg border-b border-neutral-200 bg-neutral-100">
                <button
                  type="button"
                  onClick={() => handleDelete(t.id)}
                  aria-label="Delete design"
                  className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-red-500 text-white transition-colors hover:bg-red-600"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
                <TemplateMockupPreview
                  productSlug={t.productSlug || "fruit-of-the-loom-premium-polo"}
                  colorName={t.colorName}
                  designs={t.designs ?? []}
                />
              </div>
              <div className="p-3">
                <p className="font-medium text-neutral-900">
                  {t.name ?? "Untitled template"}
                </p>
                <p className="text-xs text-neutral-500">
                  {t.productSlug} · {t.colorName} · {t.slotCount} slot
                  {t.slotCount !== 1 ? "s" : ""}
                </p>
                <button
                  type="button"
                  onClick={() => handleAddToCart(t)}
                  disabled={!!addingId || isInCart(t)}
                  className="mt-2 w-full rounded bg-teal-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingId === t.id
                    ? "Adding…"
                    : isInCart(t)
                      ? "In cart"
                      : "Add to cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
