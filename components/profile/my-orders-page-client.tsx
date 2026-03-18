"use client";

import Link from "next/link";
import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type OrderLineItem = {
  id?: string;
  description: string | null;
  quantity: number;
  amount_total: number;
};

type OrderSummary = {
  id: string;
  stripe_session_id: string;
  order_number?: number | null;
  created_at: string;
  status: string;
  amount_total: number;
  currency: string;
  line_items: OrderLineItem[];
  shipping_address: Record<string, unknown> | null;
  customer_email: string | null;
  c2o_order_id: string | null;
  tracking_url?: string | null;
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("cs-CZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function formatAmount(cents: number, currency: string): string {
  const symbol = currency.toUpperCase() === "GBP" ? "£" : currency.toUpperCase() + " ";
  return `${symbol}${(cents / 100).toFixed(2)}`;
}

function formatAddress(addr: Record<string, unknown> | null): string {
  if (!addr || typeof addr !== "object") return "—";
  const a = addr as Record<string, string>;
  const parts = [a.line1, a.line2, [a.city, a.state].filter(Boolean).join(", "), a.postal_code, a.country].filter(
    Boolean
  );
  return parts.join(", ") || "—";
}

function shortOrderId(sessionId: string): string {
  return sessionId.startsWith("cs_") ? sessionId.slice(0, 20) + "…" : sessionId.slice(0, 12) + "…";
}

export function MyOrdersPageClient() {
  const router = useRouter();
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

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

  const fetchOrders = useCallback(() => {
    if (!accessToken) return;
    fetch("/api/user/orders", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data.orders ?? []);
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load orders");
      })
      .finally(() => setLoading(false));
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) return;
    fetchOrders();
  }, [accessToken, fetchOrders]);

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
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">Order history</h1>
      {orders.length === 0 ? (
        <p className="text-neutral-600">
          You have no orders yet. Orders placed with your account email will appear here.
        </p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm"
            >
              <div className="border-b border-neutral-100 bg-neutral-50 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-neutral-900">
                      Order {shortOrderId(order.stripe_session_id)}
                      {order.c2o_order_id && (
                        <span className="ml-2 text-sm font-normal text-neutral-500">
                          (C2O: {order.c2o_order_id})
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-neutral-500">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "error"
                            ? "bg-red-100 text-red-800"
                            : "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      {order.status}
                    </span>
                    <span className="font-semibold text-neutral-900">
                      {formatAmount(order.amount_total, order.currency)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-4 py-4 sm:px-6">
                <h2 className="mb-2 text-sm font-medium text-neutral-700">Items</h2>
                <ul className="mb-4 space-y-1">
                  {order.line_items.map((item, i) => (
                    <li key={item.id ?? i} className="flex justify-between text-sm">
                      <span className="text-neutral-600">
                        {item.description ?? "Item"} × {item.quantity}
                      </span>
                      <span>{formatAmount(item.amount_total, order.currency)}</span>
                    </li>
                  ))}
                </ul>
                <h2 className="mb-1 text-sm font-medium text-neutral-700">Delivery address</h2>
                <p className="mb-4 text-sm text-neutral-600">{formatAddress(order.shipping_address)}</p>
                {order.c2o_order_id && (
                  <div className="flex items-center gap-2">
                    {order.tracking_url ? (
                      <Link
                        href={`/profile/orders/${order.id}/tracking`}
                        className="inline-flex items-center rounded-md bg-teal-600 px-3 py-2 text-sm font-medium text-white hover:bg-teal-700"
                      >
                        Track shipment
                      </Link>
                    ) : (
                      <Link
                        href={`/profile/orders/${order.id}/tracking`}
                        className="inline-flex items-center rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                      >
                        Check tracking
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
