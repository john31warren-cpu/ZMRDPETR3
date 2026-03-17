"use client";

import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type LoadTemplateClientProps = {
  templateId: string;
  sku: string;
  productSlug: string;
  color: string;
};

export function LoadTemplateClient({
  templateId,
  sku,
  productSlug,
  color,
}: LoadTemplateClientProps) {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "error" | "done">("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!templateId || !sku) {
      router.replace("/editor/customisations");
      return;
    }

    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/editor/start");
        return;
      }

      fetch("/api/user/templates", {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      })
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load templates");
          return res.json();
        })
        .then((data) => {
          const templates = data.templates ?? [];
          const template = templates.find((t: { id: string }) => t.id === templateId);
          if (!template?.designs) {
            setError("Template not found");
            setStatus("error");
            return;
          }

          const designs = template.designs as Array<{
            slot: number;
            position_code: string;
            customisation_type: string;
            previewUrl?: string | null;
            widthCm?: number;
            build_state?: Record<string, unknown>;
          }>;

          for (const d of designs) {
            const previewUrl = d.previewUrl ?? null;
            const buildState = d.build_state ?? {};
            const state = {
              step2: buildState.step2,
              step3: buildState.step3,
              step4: previewUrl
                ? {
                    previewPngUrl: previewUrl,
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
            const key = `editor-build-${sku}-${d.slot}`;
            globalThis.window?.localStorage.setItem(key, JSON.stringify(state));
          }

          setStatus("done");
          const params = new URLSearchParams();
          params.set("templateId", templateId);
          params.set("sku", sku);
          if (productSlug) params.set("productSlug", productSlug);
          if (color) params.set("color", color);
          router.replace(`/editor/customisations?${params.toString()}`);
        })
        .catch((e) => {
          setError(e instanceof Error ? e.message : "Failed to load template");
          setStatus("error");
        });
    });
  }, [templateId, sku, productSlug, color, router]);

  if (status === "error") {
    return (
      <div className="flex min-h-[200px] flex-col items-center justify-center gap-4">
        <p className="text-red-600">{error}</p>
        <button
          type="button"
          onClick={() => router.push("/profile/designs")}
          className="rounded bg-teal-600 px-4 py-2 text-sm font-medium text-white"
        >
          Back to My Designs
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      <span className="ml-3 text-sm text-neutral-600">Loading template…</span>
    </div>
  );
}
