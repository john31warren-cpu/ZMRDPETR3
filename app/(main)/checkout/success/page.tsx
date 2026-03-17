"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useWorkwearCart } from "components/cart/workwear-cart-context";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useWorkwearCart();
  const [session, setSession] = useState<{
    id?: string;
    payment_status?: string;
    amount_total?: number;
    currency?: string;
    c2o_status?: string | null;
    c2o_error?: string | null;
  } | null>(null);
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
          setSession(data);
          clearCart();
        }
      })
      .catch(() => setError("Failed to load order"))
      .finally(() => setLoading(false));
  }, [sessionId, clearCart]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-neutral-600">Loading order confirmation…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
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

  const amountFormatted =
    session?.amount_total != null && session?.currency
      ? new Intl.NumberFormat(undefined, {
          style: "currency",
          currency: session.currency.toUpperCase(),
        }).format(session.amount_total / 100)
      : null;

  const c2oFailed =
    session?.c2o_status === "error" || (session?.c2o_error && session.c2o_error.trim().length > 0);
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "info@example.com";

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <div
        className={`rounded-lg border p-8 shadow-sm ${
          c2oFailed
            ? "border-amber-300 bg-amber-50"
            : "border-neutral-200 bg-white"
        }`}
      >
        {c2oFailed ? (
          <>
            <h1 className="text-2xl font-semibold text-amber-900">
              Platba proběhla, objednávka vyžaduje pozornost
            </h1>
            <p className="mt-2 text-amber-800">
              Vaše platba proběhla, ale při zpracování objednávky došlo k chybě.
              Prosím kontaktujte nás na{" "}
              <a
                href={`mailto:${supportEmail}`}
                className="font-medium underline hover:text-amber-900"
              >
                {supportEmail}
              </a>{" "}
              s číslem objednávky.
            </p>
            {session?.c2o_error && (
              <p className="mt-4 rounded border border-amber-200 bg-white px-4 py-3 text-left text-sm text-neutral-700">
                <span className="font-medium">Chyba:</span> {session.c2o_error}
              </p>
            )}
          </>
        ) : (
          <>
            <h1 className="text-2xl font-semibold text-neutral-900">
              Order confirmed
            </h1>
            <p className="mt-2 text-neutral-600">
              Thank you for your order. We&apos;ll process it shortly.
            </p>
          </>
        )}
        {session?.id && (
          <p className="mt-4 text-sm text-neutral-500">
            Order ID: {session.id}
          </p>
        )}
        {amountFormatted && (
          <p className="mt-1 text-sm font-medium text-neutral-700">
            Total paid: {amountFormatted}
          </p>
        )}
        <Link
          href="/"
          className="mt-8 inline-block rounded bg-amber-500 px-6 py-2.5 font-semibold text-neutral-900 hover:bg-amber-400"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-center">
          <p className="text-neutral-600">Loading…</p>
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
