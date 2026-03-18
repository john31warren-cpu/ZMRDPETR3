"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useWorkwearCart } from "components/cart/workwear-cart-context";
import { PRINTING_APPLICATION_PRICE } from "lib/checkout/constants";

type Address = Record<string, unknown> | null;

type LineItem = {
  product_name: string | null;
  description: string | null;
  image: string | null;
  quantity: number;
  amount_total: number;
};

type OrderData = {
  id?: string;
  order_number?: string | null;
  payment_status?: string;
  customer_email?: string | null;
  customer_name?: string | null;
  shipping_address?: Address;
  billing_address?: Address;
  line_items?: LineItem[];
  amount_subtotal?: number | null;
  amount_shipping?: number | null;
  amount_tax?: number | null;
  amount_total?: number | null;
  currency?: string;
  delivery_method?: string | null;
  c2o_status?: string | null;
  c2o_error?: string | null;
};

function formatAmount(cents: number | null | undefined, currency: string): string {
  if (cents == null) return "—";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: (currency ?? "GBP").toUpperCase(),
  }).format(cents / 100);
}

function formatAmountPounds(amount: number, currency: string): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: (currency ?? "GBP").toUpperCase(),
  }).format(amount);
}

function formatAddress(addr: Address): string {
  if (!addr || typeof addr !== "object") return "—";
  const a = addr as Record<string, unknown>;
  const parts = [
    a.line1,
    a.line2,
    [a.city, a.state].filter(Boolean).join(", "),
    a.postal_code,
    a.country,
  ].filter(Boolean);
  return parts.join("\n") || "—";
}

function addressesEqual(a: Address, b: Address): boolean {
  if (!a || !b) return false;
  const sa = JSON.stringify({ line1: (a as Record<string, unknown>).line1, postal_code: (a as Record<string, unknown>).postal_code });
  const sb = JSON.stringify({ line1: (b as Record<string, unknown>).line1, postal_code: (b as Record<string, unknown>).postal_code });
  return sa === sb;
}

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useWorkwearCart();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing session ID");
      setLoading(false);
      return;
    }

    fetch(`/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setOrder(data);
          clearCart();
        }
      })
      .catch(() => setError("Failed to load order"))
      .finally(() => setLoading(false));
  }, [sessionId, clearCart]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-neutral-600">Loading order confirmation…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-xl font-semibold text-neutral-900">
          Something went wrong
        </h1>
        <p className="mt-2 text-neutral-600">{error}</p>
        <Link
          href="/basket"
          className="mt-6 inline-block font-medium text-amber-600 hover:text-amber-700"
        >
          Back to basket
        </Link>
      </div>
    );
  }

  const currency = order?.currency ?? "gbp";
  const currencyDisplay = (currency ?? "GBP").toUpperCase();
  const c2oFailed =
    order?.c2o_status === "error" ||
    (order?.c2o_error && order.c2o_error.trim().length > 0);
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "info@example.com";
  const firstName = order?.customer_name?.split(" ")[0] ?? "";
  const trackUrl =
    order?.customer_email && order?.id
      ? `/track?orderId=${encodeURIComponent(order.id)}&email=${encodeURIComponent(order.customer_email)}`
      : null;
  const billingSameAsShipping = addressesEqual(
    order?.shipping_address ?? null,
    order?.billing_address ?? null
  );

  const totalItems =
    order?.line_items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
  const deliveryLabel =
    order?.delivery_method === "economy"
      ? "Economy dispatch"
      : "Standard dispatch";

  const subtotalPounds =
    order?.amount_subtotal != null ? order.amount_subtotal / 100 : 0;
  const deliveryPounds =
    order?.amount_shipping != null ? order.amount_shipping / 100 : 0;
  const vatPounds = order?.amount_tax != null ? order.amount_tax / 100 : 0;
  const totalExVat = subtotalPounds + deliveryPounds;
  const totalIncVat =
    order?.amount_total != null ? order.amount_total / 100 : totalExVat + vatPounds;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-neutral-700">
          Home
        </Link>
        <span className="mx-2">→</span>
        <Link href="/basket" className="hover:text-neutral-700">
          Basket
        </Link>
        <span className="mx-2">→</span>
        <span className="text-neutral-900">Order confirmation</span>
      </nav>

      {c2oFailed ? (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-6">
          <h1 className="text-xl font-semibold text-amber-900">
            Payment successful, order requires attention
          </h1>
          <p className="mt-2 text-amber-800">
            Your payment was successful, but there was an error processing your
            order. Please contact us at{" "}
            <a
              href={`mailto:${supportEmail}`}
              className="font-medium underline hover:text-amber-900"
            >
              {supportEmail}
            </a>{" "}
            with your order number.
          </p>
          {order?.c2o_error && (
            <p className="mt-4 rounded border border-amber-200 bg-white px-4 py-3 text-left text-sm text-neutral-700">
              <span className="font-medium">Error:</span> {order.c2o_error}
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="mb-10">
            <h1 className="text-2xl font-bold text-neutral-900">
              Thank you for your order{firstName ? `, ${firstName}` : ""}!
            </h1>
            <p className="mt-2 text-neutral-600">
              Your order has been received. We&apos;ll process it shortly and
              send you an email confirmation.
            </p>
            {(order?.order_number || order?.id) && (
              <p className="mt-4 text-lg font-semibold text-neutral-800">
                Your order number is{" "}
                {order.order_number ? `#${order.order_number}` : order.id}
              </p>
            )}
          </div>

          <section className="mb-10 rounded-lg border border-neutral-200 bg-white p-6">
            <div className="space-y-6">
              <div>
                <h3 className="mb-4 text-base font-semibold text-neutral-900">
                  Summary
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Sub-Total</span>
                    <span>
                      {subtotalPounds.toFixed(2)} {currencyDisplay}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Delivery</span>
                    <span>
                      {deliveryPounds.toFixed(2)} {currencyDisplay}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-600">VAT</span>
                    <span>
                      {vatPounds.toFixed(2)} {currencyDisplay}
                    </span>
                  </div>
                  <div className="border-t border-neutral-200 pt-2">
                    <div className="flex justify-between font-medium">
                      <span>Total (ex VAT)</span>
                      <span>
                        {totalExVat.toFixed(2)} {currencyDisplay}
                      </span>
                    </div>
                    <div className="mt-1 flex justify-between font-medium">
                      <span>Total (inc VAT)</span>
                      <span>
                        {totalIncVat.toFixed(2)} {currencyDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 text-base font-semibold text-neutral-900">
                  Product
                </h3>
                <p className="mb-3 text-sm text-neutral-600">
                  Total Items: {totalItems}
                </p>
                <div className="space-y-4">
                  {order?.line_items?.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 rounded border border-neutral-200 bg-white p-3"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-neutral-200 bg-neutral-100">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt=""
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
                            —
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-neutral-900">
                          {item.product_name ?? item.description ?? "—"}
                        </p>
                        <p className="text-xs text-neutral-600">
                          Qty {item.quantity}
                          {item.description && ` | ${item.description}`}
                        </p>
                        <p className="mt-1 text-xs">
                          <span className="text-green-600">Customised ✓</span>
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {formatAmount(item.amount_total, currency)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {totalItems > 0 && (
                <div>
                  <h3 className="mb-4 text-base font-semibold text-neutral-900">
                    Customisation Prices
                  </h3>
                  <div className="space-y-1 text-sm text-neutral-600">
                    <p>1 x Origination Charge (Print Logo): Free</p>
                    <p>
                      {totalItems} x Printing Application:{" "}
                      {formatAmountPounds(
                        totalItems * PRINTING_APPLICATION_PRICE,
                        currency
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="mb-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
                Delivery information
              </h2>
              <div className="space-y-2 text-sm text-neutral-800">
                {order?.customer_name && (
                  <p className="font-medium">{order.customer_name}</p>
                )}
                <pre className="whitespace-pre-wrap font-sans">
                  {formatAddress(order?.shipping_address ?? null)}
                </pre>
              </div>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-500">
                Billing information
              </h2>
              {billingSameAsShipping ? (
                <div className="space-y-2 text-sm">
                  {order?.customer_name && (
                    <p className="font-medium text-neutral-800">
                      {order.customer_name}
                    </p>
                  )}
                  <p className="text-neutral-600">
                    Same as delivery address
                  </p>
                </div>
              ) : (
                <div className="space-y-2 text-sm text-neutral-800">
                  {order?.customer_name && (
                    <p className="font-medium">{order.customer_name}</p>
                  )}
                  <pre className="whitespace-pre-wrap font-sans">
                    {formatAddress(order?.billing_address ?? null)}
                  </pre>
                </div>
              )}
            </div>
          </section>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-6 py-3 font-semibold text-neutral-900 transition-colors hover:bg-amber-400"
            >
              Continue shopping
            </Link>
            {trackUrl && (
              <Link
                href={trackUrl}
                className="inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white px-6 py-3 font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
              >
                Track order
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-neutral-600">Loading…</p>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
