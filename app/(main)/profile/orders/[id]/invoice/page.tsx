"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const COMPANY = {
  name: "Workwearandprint ltd",
  address: ["1 Pembroke Broadway", "Camberley", "GU135DX"],
  vatNo: "GB677635481",
};

type LineItem = {
  product_name: string | null;
  description: string | null;
  quantity: number;
  amount_total: number;
};

type OrderData = {
  id: string;
  order_number: string | null;
  created_at: string;
  status: string;
  customer_email: string | null;
  customer_name: string | null;
  company_name: string | null;
  customer_tax_id: string | null;
  shipping_address: Record<string, unknown> | null;
  billing_address: Record<string, unknown> | null;
  line_items: LineItem[];
  amount_subtotal: number | null;
  amount_shipping: number | null;
  amount_tax: number | null;
  amount_total: number;
  currency: string;
  delivery_method: string | null;
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function formatDateShort(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "";
  }
}

function formatAmount(cents: number, currency: string): string {
  const symbol = currency.toUpperCase() === "GBP" ? "£" : currency.toUpperCase() + " ";
  return `${symbol}${(cents / 100).toFixed(2)}`;
}

function formatAddress(addr: Record<string, unknown> | null): string {
  if (!addr || typeof addr !== "object") return "—";
  const a = addr as Record<string, unknown>;
  const parts = [
    a.company_name,
    a.name,
    a.line1,
    a.line2,
    [a.city, a.state].filter(Boolean).join(", "),
    a.postal_code,
    a.country,
  ].filter(Boolean);
  const seen = new Set<string>();
  return parts
    .filter((p) => {
      const s = String(p).trim();
      if (!s || seen.has(s)) return false;
      seen.add(s);
      return true;
    })
    .join(", ") || "—";
}

function formatDeliveryMethod(method: string | null): string {
  if (!method) return "Standard dispatch";
  if (method === "economy") return "Economy dispatch";
  if (method === "standard") return "Standard dispatch (Delivery (UK))";
  return method;
}

export default function OrderInvoicePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const fetchOrder = useCallback(() => {
    if (!accessToken || !id) return;
    fetch(`/api/user/orders/${id}/invoice-data`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load invoice");
        return res.json();
      })
      .then((data) => {
        setOrder(data);
      })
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
    if (accessToken && id) fetchOrder();
  }, [accessToken, id, fetchOrder]);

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

  if (error || !order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <p className="text-red-600">{error ?? "Order not found"}</p>
        <Link href="/profile" className="mt-4 inline-block text-blue-600 hover:text-blue-700">
          ← Back to account
        </Link>
      </div>
    );
  }

  const orderNum = order.order_number ?? order.id.slice(0, 8);
  const statusLabel = order.status === "completed" ? "Processing Order" : order.status;

  return (
    <div className="mx-auto max-w-3xl bg-white px-4 py-8 print:max-w-none print:px-6 print:py-4">
      <div className="mb-6 flex items-center justify-between print:hidden">
        <Link href="/profile" className="text-blue-600 hover:text-blue-700">
          ← Back to account
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
        >
          Print Invoice
        </button>
      </div>

      <div className="print:block">
        {/* Header: INVOICE centered, logo left, company right */}
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12 shrink-0">
              <img
                src="/logo.png"
                alt={COMPANY.name}
                className="h-12 w-12 object-contain"
              />
            </div>
            <div className="text-sm text-neutral-600">
              <span className="font-medium text-neutral-900">#{orderNum}</span>{" "}
              {formatDateShort(order.created_at)} {formatTime(order.created_at)}
            </div>
          </div>
          <div className="text-right text-sm text-neutral-700">
            <div className="font-semibold text-neutral-900">{COMPANY.name}</div>
            {COMPANY.address.map((line) => (
              <div key={line}>{line}</div>
            ))}
            <div className="mt-1">VAT no: {COMPANY.vatNo}</div>
          </div>
        </div>

        <h1 className="mb-6 text-center text-2xl font-bold uppercase tracking-wide text-neutral-900">
          Invoice
        </h1>

        {/* Order header */}
        <div className="mb-4 border-b border-neutral-200 pb-4">
          <h2 className="text-lg font-bold text-neutral-900">
            Order #{orderNum} ({statusLabel})
          </h2>
          <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm">
            <span className="font-medium text-neutral-700">
              Order Date: {formatDate(order.created_at)}
            </span>
            <span className="font-bold text-neutral-900">
              Order Total: {formatAmount(order.amount_total, order.currency)}
            </span>
          </div>
        </div>

        {/* Main table: Delivery | Products */}
        <div className="mb-6 border border-neutral-300">
          <div className="grid border-b border-neutral-300 sm:grid-cols-2">
            <div className="border-b border-neutral-300 p-4 sm:border-b-0 sm:border-r">
              <div className="mb-2 text-sm font-bold text-neutral-700">
                Delivery Address
              </div>
              <p className="whitespace-pre-line text-sm text-neutral-900">
                {formatAddress(order.shipping_address)}
              </p>
              <div className="mt-3 text-sm">
                <span className="font-medium text-neutral-600">Shipping Method: </span>
                {formatDeliveryMethod(order.delivery_method)}
              </div>
            </div>
            <div className="p-4">
              <div className="mb-2 text-sm font-bold text-neutral-700">Products</div>
              <div className="space-y-2 text-sm">
                {order.line_items.map((item, i) => (
                  <div key={i}>
                    <span className="font-medium text-neutral-900">
                      {item.quantity} x {item.product_name ?? item.description ?? "Item"}
                    </span>{" "}
                    <span className="text-neutral-700">
                      {formatAmount(item.amount_total, order.currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Billing Information */}
        <div className="mb-6">
          <h3 className="mb-2 text-sm font-bold text-neutral-900">
            Billing Information
          </h3>
          <div className="flex flex-wrap justify-between gap-4">
            <div className="space-y-1 text-sm text-neutral-700">
              {order.customer_name && (
                <div className="font-medium text-neutral-900">{order.customer_name}</div>
              )}
              {order.company_name && (
                <div>{order.company_name}</div>
              )}
              {order.customer_tax_id && (
                <div>VAT no: {order.customer_tax_id}</div>
              )}
              <div>{formatAddress(order.billing_address ?? order.shipping_address)}</div>
            </div>
            <div className="text-right text-sm">
              <div className="text-neutral-600">Payment Method: Credit or Debit Card</div>
            </div>
          </div>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-full max-w-xs space-y-1 text-sm">
            {order.amount_subtotal != null && (
              <div className="flex justify-between">
                <span className="text-neutral-600">Sub-Total:</span>
                <span>{formatAmount(order.amount_subtotal, order.currency)}</span>
              </div>
            )}
            {order.amount_shipping != null && order.amount_shipping > 0 && (
              <div className="flex justify-between">
                <span className="text-neutral-600">
                  {formatDeliveryMethod(order.delivery_method)}:
                </span>
                <span>{formatAmount(order.amount_shipping, order.currency)}</span>
              </div>
            )}
            {order.amount_tax != null && order.amount_tax > 0 && (
              <div className="flex justify-between">
                <span className="text-neutral-600">VAT:</span>
                <span>{formatAmount(order.amount_tax, order.currency)}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-neutral-900">
              <span>Total:</span>
              <span>{formatAmount(order.amount_total, order.currency)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
