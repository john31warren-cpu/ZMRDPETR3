"use client";

import Footer from "components/layout/footer";
import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type TrackingData = {
  tracking_url: string | null;
  order_status: string | null;
  shipped_by: string | null;
  progress_images: string[];
};

function shortOrderId(id: string): string {
  if (id.length <= 12) return id;
  return id.slice(0, 8) + "…";
}

export default function OrderTrackingPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [data, setData] = useState<TrackingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const fetchTracking = useCallback(() => {
    if (!accessToken || !id) return;
    setLoading(true);
    setError(null);
    fetch(`/api/user/orders/${id}/tracking`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 404) throw new Error("Order not found");
          if (res.status === 403) throw new Error("Access denied");
          if (res.status === 503) throw new Error("Unable to fetch tracking. Please try again later.");
          throw new Error("Failed to load tracking");
        }
        return res.json();
      })
      .then(setData)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, [accessToken, id]);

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
    if (accessToken && id) fetchTracking();
  }, [accessToken, id, fetchTracking]);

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
          href="/profile/orders"
          className="mb-6 inline-flex items-center text-sm text-teal-600 hover:text-teal-700"
        >
          ← Back to orders
        </Link>

        <h1 className="mb-6 text-2xl font-bold text-neutral-900">Order tracking</h1>

        {loading && (
          <div className="flex min-h-[200px] items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && data && (
          <div className="space-y-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
            <div>
              <p className="text-sm text-neutral-500">Order</p>
              <p className="font-medium text-neutral-900">{shortOrderId(id)}</p>
            </div>

            {data.order_status && (
              <div>
                <p className="text-sm text-neutral-500">Status</p>
                <p
                  className={
                    data.order_status === "Dispatched"
                      ? "font-medium text-green-700"
                      : data.order_status === "Processing Order" || data.order_status === "On Hold"
                        ? "font-medium text-amber-700"
                        : "font-medium text-neutral-900"
                  }
                >
                  {data.order_status}
                </p>
              </div>
            )}

            {data.shipped_by && (
              <div>
                <p className="text-sm text-neutral-500">Carrier</p>
                <p className="font-medium text-neutral-900">{data.shipped_by}</p>
              </div>
            )}

            {data.tracking_url ? (
              <a
                href={data.tracking_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
              >
                Track shipment →
              </a>
            ) : (
              <p className="text-sm text-neutral-600">
                {data.order_status === "Processing Order" || data.order_status === "On Hold"
                  ? "Tracking available once dispatched"
                  : "Not yet dispatched"}
              </p>
            )}

            {data.progress_images && data.progress_images.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-neutral-700">Production progress</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {data.progress_images.map((url, idx) => (
                    <a
                      key={`${url}-${idx}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="overflow-hidden rounded border border-neutral-200"
                    >
                      <img
                        src={url}
                        alt="Production progress"
                        className="h-24 w-full object-cover"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
