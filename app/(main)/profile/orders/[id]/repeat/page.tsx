"use client";

import Footer from "components/layout/footer";
import { useWorkwearCart } from "components/cart/workwear-cart-context";
import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type RepeatLine = {
  lineData: {
    productSlug: string;
    productName: string;
    colorName: string;
    colorIndex: number;
    sizeBreakdown: Record<string, number>;
    unitPrice: number;
    currency: string;
    representativeSku: string;
    image?: string;
  };
  designs: { slot: number; buildState: Record<string, unknown> }[];
};

export default function RepeatOrderPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;
  const { addLine, clearCart, hydrated } = useWorkwearCart();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const loadAndPopulate = useCallback(() => {
    if (!accessToken || !orderId || !hydrated) return;

    setLoading(true);
    setError(null);

    fetch(`/api/user/orders/${orderId}/repeat`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 404) throw new Error("Order not found");
          if (res.status === 403) throw new Error("Access denied");
          throw new Error("Failed to load order");
        }
        return res.json();
      })
      .then((data: { lines: RepeatLine[] }) => {
        const lines = data.lines ?? [];
        if (lines.length === 0) {
          setError("No items to repeat");
          setLoading(false);
          return;
        }

        clearCart();

        let completed = 0;
        const total = lines.length;

        for (const item of lines) {
          addLine(item.lineData, (newLineId) => {
            if (typeof globalThis.window !== "undefined" && item.designs?.length) {
              for (const d of item.designs) {
                const state = d.buildState ?? {};
                globalThis.localStorage.setItem(
                  `editor-build-${newLineId}-${d.slot}`,
                  JSON.stringify(state)
                );
              }
            }
            completed++;
            if (completed >= total) {
              setTimeout(() => router.replace("/basket"), 0);
            }
          });
        }

        if (total === 0) {
          setLoading(false);
        }
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to repeat order");
        setLoading(false);
      });
  }, [accessToken, orderId, hydrated, addLine, clearCart, router]);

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

  useEffect(() => {
    if (accessToken && orderId && hydrated) {
      loadAndPopulate();
    }
  }, [accessToken, orderId, hydrated, loadAndPopulate]);

  if (!accessToken && !error) {
    return (
      <>
        <div className="mx-auto flex min-h-[200px] max-w-2xl items-center justify-center px-4 py-8">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-2xl px-4 py-8">
        <Link
          href="/profile"
          className="mb-6 inline-flex items-center text-sm text-teal-600 hover:text-teal-700"
        >
          ← Back to account
        </Link>

        <h1 className="mb-6 text-2xl font-bold text-neutral-900">Repeat order</h1>

        {loading && (
          <div className="flex min-h-[200px] flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
            <p className="text-sm text-neutral-600">Adding items to your basket…</p>
          </div>
        )}

        {error && (
          <div className="space-y-4">
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {error}
            </div>
            <Link
              href="/profile"
              className="inline-flex rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
            >
              Back to account
            </Link>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
