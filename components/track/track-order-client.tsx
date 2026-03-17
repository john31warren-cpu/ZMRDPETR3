"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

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

export function TrackOrderClient() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState<TrackingData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const fetchTracking = useCallback(async (oid: string, em: string) => {
    if (!oid.trim() || !em.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    setSearched(true);
    try {
      const res = await fetch(
        `/api/orders/track-by-email?orderId=${encodeURIComponent(oid.trim())}&email=${encodeURIComponent(em.trim())}`
      );
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        if (res.status === 404) throw new Error("Order not found. Check your order ID and email.");
        if (res.status === 503) throw new Error("Unable to fetch tracking. Please try again later.");
        throw new Error((json.error as string) || "Failed to load tracking");
      }
      const result = await res.json();
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load tracking");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const oid = searchParams.get("orderId")?.trim();
    const em = searchParams.get("email")?.trim();
    if (oid && em) {
      setOrderId(oid);
      setEmail(em);
      fetchTracking(oid, em);
    }
  }, [searchParams, fetchTracking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchTracking(orderId, email);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="mb-6 text-4xl font-bold">Track your order</h1>
      <p className="mb-8 text-neutral-600">
        Enter your order ID and email to view order status and tracking information. Your order ID
        was sent to your email after checkout.
      </p>

      <form onSubmit={handleSubmit} className="mb-10 space-y-4">
        <div>
          <label htmlFor="track-orderId" className="mb-1 block text-sm font-medium text-neutral-700">
            Order ID
          </label>
          <input
            id="track-orderId"
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. cs_xxx or your order number"
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="track-email" className="mb-1 block text-sm font-medium text-neutral-700">
            Email address
          </label>
          <input
            id="track-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="The email used for this order"
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-amber-400 px-6 py-3 font-medium text-neutral-900 transition-colors hover:bg-amber-300 disabled:opacity-50"
        >
          {loading ? "Loading…" : "Track order"}
        </button>
      </form>

      {loading && (
        <div className="flex min-h-[120px] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
        </div>
      )}

      {error && searched && (
        <div className="mb-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && data && searched && (
        <div className="space-y-6 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <div>
            <p className="text-sm text-neutral-500">Order</p>
            <p className="font-medium text-neutral-900">{shortOrderId(orderId)}</p>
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

      <p className="mt-8 text-sm text-neutral-500">
        <Link href="/profile/orders" className="text-teal-600 hover:text-teal-700">
          Signed in? View my orders
        </Link>
      </p>
    </div>
  );
}
