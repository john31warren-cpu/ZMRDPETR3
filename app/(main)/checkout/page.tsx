"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import type { StripeCheckout, StripePaymentElement } from "@stripe/stripe-js";
import { useWorkwearCart } from "components/cart/workwear-cart-context";
import { useCheckout } from "components/checkout/checkout-context";
import { CheckoutOrderSummary } from "components/checkout/checkout-order-summary";
import type { CheckoutAddress } from "components/checkout/checkout-context";
import { UsageRightsInfo } from "components/checkout/usage-rights-info";
import { CheckoutStepper } from "components/checkout/checkout-stepper";
import { CheckoutPaymentErrorBoundary } from "components/checkout/checkout-payment-error-boundary";
import { useCheckoutAddresses } from "components/checkout/checkout-address-select";
import { createClient } from "lib/supabase/client";
import {
  DELIVERY_DAYS,
  DELIVERY_DAY_RANGE,
  formatDeliveryDate,
} from "lib/checkout/constants";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const CUSTOMER_TYPES = [
  "Business",
  "Group of team",
  "Charity",
  "School",
  "Individual",
] as const;

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  taxId: string;
  address: CheckoutAddress;
  deliveryMethod: "economy" | "standard";
  orderNotes: string;
  companyName: string;
  customerType: string;
  usageRightsConfirmed: boolean;
};

const emptyForm: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  taxId: "",
  address: {
    firstName: "",
    lastName: "",
    line1: "",
    line2: "",
    city: "",
    postcode: "",
    country: "United Kingdom",
  },
  deliveryMethod: "standard",
  orderNotes: "",
  companyName: "",
  customerType: "",
  usageRightsConfirmed: false,
};

function validateStep1(form: FormData): string | null {
  if (!form.firstName.trim()) return "First name is required";
  if (!form.lastName.trim()) return "Last name is required";
  if (!form.email.trim()) return "Email is required";
  if (!form.phone.trim()) return "Phone is required";
  if (!form.usageRightsConfirmed) return "You must confirm usage rights before continuing";
  return null;
}

function validateStep2(form: FormData): string | null {
  if (!form.address.line1.trim()) return "Address line 1 is required";
  if (!form.address.city.trim()) return "City is required";
  if (!form.address.postcode.trim()) return "Postcode is required";
  return null;
}

function validateDeliveryStep(form: FormData, isLoggedIn: boolean, savedAddresses: { id: string }[], selectedId: string | null): string | null {
  if (isLoggedIn && savedAddresses.length > 0 && !selectedId) {
    return "Please select a delivery address";
  }
  if (!isLoggedIn && savedAddresses.length === 0) return null;
  if (isLoggedIn && savedAddresses.length === 0) return null;
  return null;
}

function validateForm(form: FormData): string | null {
  const s1 = validateStep1(form);
  if (s1) return s1;
  const s2 = validateStep2(form);
  if (s2) return s2;
  return null;
}

function toStripeAddress(addr: CheckoutAddress) {
  return {
    country: "GB",
    line1: addr.line1 || undefined,
    line2: addr.line2 || undefined,
    city: addr.city || undefined,
    postal_code: addr.postcode || undefined,
  };
}

function sendCancelSession(sessionId: string) {
  fetch("/api/checkout/cancel-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
    keepalive: true,
  }).catch(() => {});
}

export default function CheckoutPage() {
  const { lines, hydrated } = useWorkwearCart();
  const {
    deliveryAddress,
    shippingOption,
    setDeliveryAddress,
    setShippingOption,
  } = useCheckout();
  const [form, setForm] = useState<FormData>(() => ({
    ...emptyForm,
    firstName: deliveryAddress?.firstName ?? "",
    lastName: deliveryAddress?.lastName ?? "",
    address: deliveryAddress ?? emptyForm.address,
    deliveryMethod: shippingOption,
    companyName: deliveryAddress?.companyName ?? "",
  }));
  const [step, setStep] = useState(1);
  const [showPayment, setShowPayment] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [payLoading, setPayLoading] = useState(false);
  const [paymentFormReady, setPaymentFormReady] = useState(false);
  const checkoutRef = useRef<StripeCheckout | null>(null);
  const paymentElementRef = useRef<StripePaymentElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const addressContainerRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string | null>(null);
  const addressElementRef = useRef<import("@stripe/stripe-js").StripeAddressElement | null>(null);
  const billingAddressContainerRef = useRef<HTMLDivElement>(null);
  const billingAddressElementRef = useRef<import("@stripe/stripe-js").StripeAddressElement | null>(null);
  const {
    isLoggedIn,
    addresses: savedAddresses,
    toCheckoutAddress,
    formatAddress,
    saveAddress,
    deleteAddress,
  } = useCheckoutAddresses();
  const [selectedSavedAddressId, setSelectedSavedAddressId] = useState<string | null>(null);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [userLoaded, setUserLoaded] = useState(false);
  const [paymentRetryKey, setPaymentRetryKey] = useState(0);

  // Registered: load user profile (name, phone) from metadata
  useEffect(() => {
    if (!isLoggedIn) {
      setUserLoaded(true);
      return;
    }
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const m = user.user_metadata as Record<string, string> | undefined;
        setForm((prev) => ({
          ...prev,
          firstName: m?.first_name?.trim() || prev.firstName,
          lastName: m?.last_name?.trim() || prev.lastName,
          phone: m?.phone?.trim() || prev.phone,
          email: user.email?.trim() || prev.email,
        }));
      }
      setUserLoaded(true);
    });
  }, [isLoggedIn]);

  useEffect(() => {
    if (deliveryAddress) {
      setForm((prev) => ({
        ...prev,
        firstName: deliveryAddress.firstName,
        lastName: deliveryAddress.lastName,
        address: deliveryAddress,
        companyName: deliveryAddress.companyName ?? "",
      }));
    }
  }, [deliveryAddress]);

  useEffect(() => {
    setForm((prev) => ({ ...prev, deliveryMethod: shippingOption }));
  }, [shippingOption]);

  // Pre-select first address for registered users when addresses load
  useEffect(() => {
    if (isLoggedIn && savedAddresses.length > 0 && !selectedSavedAddressId) {
      const first = savedAddresses[0];
      if (first) {
        setSelectedSavedAddressId(first.id);
        const addr = toCheckoutAddress(first);
        setForm((prev) => ({
          ...prev,
          address: {
            ...prev.address,
            line1: addr.line1,
            line2: addr.line2,
            city: addr.city,
            postcode: addr.postcode,
            country: addr.country,
            companyName: addr.companyName,
          },
          companyName: addr.companyName ?? prev.companyName,
        }));
      }
    }
  }, [isLoggedIn, savedAddresses, selectedSavedAddressId, toCheckoutAddress]);

  const handleNextStep = useCallback(async () => {
    if (isLoggedIn) {
      if (step === 1) {
        const err = validateStep1(form);
        if (err) {
          setFormError(err);
          return;
        }
        setFormError(null);
        setStep(2);
      } else if (step === 2) {
        const err = validateDeliveryStep(form, isLoggedIn, savedAddresses, selectedSavedAddressId);
        if (err) {
          setFormError(err);
          return;
        }
        if (savedAddresses.length === 0 || showAddAddressForm) {
          const err2 = validateStep2(form);
          if (err2) {
            setFormError(err2);
            return;
          }
        }
        if (savedAddresses.length === 0 && form.address.line1?.trim()) {
          const result = await saveAddress(form.address);
          if (!result.ok) {
            setFormError("Failed to save address");
            return;
          }
          if (result.id) setSelectedSavedAddressId(result.id);
        }
        setFormError(null);
        setDeliveryAddress({
          ...form.address,
          firstName: form.firstName,
          lastName: form.lastName,
        });
        setShippingOption(form.deliveryMethod);
        setCheckoutError(null);
        setShowPayment(true);
      }
    } else {
      if (step === 1) {
        const err = validateStep1(form);
        if (err) {
          setFormError(err);
          return;
        }
        setFormError(null);
        setStep(2);
      } else if (step === 2) {
        setFormError(null);
        setShippingOption(form.deliveryMethod);
        setCheckoutError(null);
        setShowPayment(true);
      }
    }
  }, [step, form, isLoggedIn, savedAddresses, selectedSavedAddressId, showAddAddressForm, saveAddress, setDeliveryAddress, setShippingOption]);

  const handleBackStep = useCallback(() => {
    if (showPayment) {
      setShowPayment(false);
      setPaymentFormReady(false);
      setStep(2);
    } else if (step === 2) {
      setStep(1);
    }
  }, [step, showPayment]);

  useEffect(() => {
    if (!showPayment || !containerRef.current || lines.length === 0) return;

    let mounted = true;

    async function initCheckout() {
      const stripe = await stripePromise;
      if (!stripe || !mounted || !containerRef.current) return;

      try {
        let userId: string | undefined;
        if (isLoggedIn) {
          const supabase = createClient();
          const { data: { user } } = await supabase.auth.getUser();
          if (user?.id) userId = user.id;
        }

        const hasAddress =
          form.address.line1?.trim() &&
          form.address.city?.trim() &&
          form.address.postcode?.trim();
        const body: Record<string, unknown> = {
          lines,
          userId,
          customer: {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            phone: form.phone,
            taxId: form.taxId?.trim() || undefined,
          },
          deliveryMethod: form.deliveryMethod,
          orderNotes: form.orderNotes || undefined,
          companyName: form.companyName || undefined,
          customerType: form.customerType || undefined,
          usageRightsConfirmed: form.usageRightsConfirmed,
        };
        if (hasAddress) {
          const address: Record<string, string> = {
            line1: form.address.line1,
            line2: form.address.line2 ?? "",
            city: form.address.city,
            postcode: form.address.postcode,
          };
          if (form.address.state?.trim()) {
            address.state = form.address.state.trim();
          }
          (body as { address: Record<string, string> }).address = address;
        }
        const res = await fetch("/api/checkout/create-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json?.error ?? "Failed to create checkout session");
        }
        const { clientSecret, sessionId } = json;
        if (!clientSecret) {
          throw new Error("Invalid checkout response");
        }
        if (!mounted) return;

        sessionIdRef.current = sessionId ?? null;

        const customerName = `${form.firstName} ${form.lastName}`.trim();
        const hasAddr =
          form.address.line1?.trim() &&
          form.address.city?.trim() &&
          form.address.postcode?.trim();
        let defaultValues: { shippingAddress: { name: string; address: { country: string; line1?: string; line2?: string; city?: string; postal_code?: string } }; billingAddress: { name: string; address: { country: string; line1?: string; line2?: string; city?: string; postal_code?: string } } } | undefined;
        if (hasAddr) {
          const stripeAddr = toStripeAddress(form.address);
          const addr = {
            name: customerName,
            address: {
              country: stripeAddr.country ?? "GB",
              line1: stripeAddr.line1,
              line2: stripeAddr.line2,
              city: stripeAddr.city,
              postal_code: stripeAddr.postal_code,
            },
          };
          defaultValues = { shippingAddress: addr, billingAddress: addr };
        }

        const checkout = stripe.initCheckout({
          clientSecret,
          defaultValues,
          elementsOptions: {
            syncAddressCheckbox: "shipping",
          },
        });

        if (!mounted || !containerRef.current) return;

        checkoutRef.current = checkout;

        let elementsReady = 0;
        const totalElements = 3;
        const maybeSetReady = () => {
          elementsReady += 1;
          if (mounted && elementsReady >= totalElements) {
            setPaymentFormReady(true);
          }
        };

        if (addressContainerRef.current) {
          const addressElement = checkout.createShippingAddressElement();
          addressElementRef.current = addressElement;
          addressElement.on("ready", maybeSetReady);
          addressElement.mount(addressContainerRef.current);
        }

        if (billingAddressContainerRef.current) {
          const billingElement = checkout.createBillingAddressElement();
          billingAddressElementRef.current = billingElement;
          billingElement.on("ready", maybeSetReady);
          billingElement.mount(billingAddressContainerRef.current);
        }

        const paymentElement = checkout.createPaymentElement({
          layout: {
            type: "accordion",
            defaultCollapsed: false,
            radios: "never",
          },
          paymentMethodOrder: ["card"],
          fields: {
            billingDetails: {
              address: "never",
            },
          },
        });
        paymentElement.on("loaderror", (event: { error?: { message?: string } }) => {
          if (mounted) {
            const msg = event?.error?.message ?? "Payment form failed to load. Please try again or refresh the page.";
            setCheckoutError(msg);
          }
        });
        paymentElement.on("ready", maybeSetReady);
        paymentElementRef.current = paymentElement;
        paymentElement.mount(containerRef.current);
      } catch (err) {
        if (mounted) {
          setCheckoutError(
            err instanceof Error ? err.message : "Failed to load payment form"
          );
        }
      }
    }

    initCheckout();

    return () => {
      mounted = false;
      const sessionId = sessionIdRef.current;
      const paymentElement = paymentElementRef.current;
      const addressEl = addressElementRef.current;
      const billingEl = billingAddressElementRef.current;
      const checkout = checkoutRef.current;
      if (addressEl) {
        try {
          addressEl.destroy();
        } catch {
          // ignore
        }
        addressElementRef.current = null;
      }
      if (billingEl) {
        try {
          billingEl.destroy();
        } catch {
          // ignore
        }
        billingAddressElementRef.current = null;
      }
      if (paymentElement) {
        try {
          paymentElement.destroy();
        } catch {
          // ignore
        }
        paymentElementRef.current = null;
      }
      checkoutRef.current = null;

      if (sessionId) {
        sendCancelSession(sessionId);
        sessionIdRef.current = null;
      }
    };
  }, [showPayment, paymentRetryKey, lines, isLoggedIn, form.firstName, form.lastName, form.email, form.phone, form.taxId, form.address, form.deliveryMethod, form.orderNotes, form.companyName, form.customerType, form.usageRightsConfirmed]);

  useEffect(() => {
    if (!showPayment || !sessionIdRef.current) return;

    const handleLeave = () => {
      const sid = sessionIdRef.current;
      if (sid) sendCancelSession(sid);
    };

    const handleBeforeUnload = () => {
      handleLeave();
    };

    const handlePageHide = () => {
      handleLeave();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        handleLeave();
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("pagehide", handlePageHide);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("pagehide", handlePageHide);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [showPayment]);

  const handlePay = useCallback(async () => {
    const checkout = checkoutRef.current;
    if (!checkout) return;

    setPayLoading(true);
    try {
      const loadResult = await checkout.loadActions();
      if (loadResult.type !== "success") {
        throw new Error(
          loadResult.type === "error"
            ? loadResult.error?.message ?? "Failed to load payment"
            : "Unknown error"
        );
      }
      const { actions } = loadResult;
      const confirmResult = await actions.confirm({ redirect: "if_required" });
      if (confirmResult.type !== "success") {
        throw new Error(
          confirmResult.type === "error"
            ? confirmResult.error?.message ?? "Payment failed"
            : "Unknown error"
        );
      }
      sessionIdRef.current = null;
      window.location.href = `/checkout/success?session_id=${confirmResult.session.id}`;
    } catch (err) {
      setCheckoutError(
        err instanceof Error ? err.message : "Payment failed"
      );
    } finally {
      setPayLoading(false);
    }
  }, []);

  const handleGoBack = useCallback(() => {
    setCheckoutError(null);
    setShowPayment(false);
    setPaymentFormReady(false);
    if (!isLoggedIn) setStep(2);
  }, [isLoggedIn]);

  const handleStepClick = useCallback(
    (stepId: number) => {
      if (showPayment) {
        setCheckoutError(null);
        setShowPayment(false);
        setPaymentFormReady(false);
        setStep(stepId);
      } else if (step === 2 && stepId === 1) {
        setStep(1);
      }
    },
    [showPayment, step]
  );

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-sm text-neutral-500">Loading…</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-semibold text-neutral-900">Checkout</h1>
        <div className="mt-8 rounded-lg border border-neutral-200 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-600">Your basket is empty.</p>
          <Link
            href="/basket"
            className="mt-4 inline-block font-medium text-amber-600 hover:text-amber-700"
          >
            Back to basket
          </Link>
        </div>
      </div>
    );
  }

  if (showPayment) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-4 text-2xl font-semibold text-neutral-900">
          Checkout
        </h1>
        <CheckoutStepper
          currentStep={3}
          onStepClick={handleStepClick}
        />
        {checkoutError && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-800">{checkoutError}</p>
            <button
              type="button"
              onClick={handleGoBack}
              className="mt-2 text-sm font-medium text-red-700 underline"
            >
              Go back and try again
            </button>
          </div>
        )}
        <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
          <CheckoutPaymentErrorBoundary
            onRetry={() => setPaymentRetryKey((k) => k + 1)}
            onGoBack={handleGoBack}
          >
            <div className="relative space-y-6">
              {!paymentFormReady && !checkoutError && (
              <div className="absolute inset-0 z-[100] flex min-h-[480px] items-center justify-center rounded-lg bg-white">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-300 border-t-green-600" />
                  <p className="text-sm font-medium text-neutral-600">
                    Preparing payment form…
                  </p>
                </div>
              </div>
            )}
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                Delivery address
              </h2>
              <div
                ref={addressContainerRef}
                className="min-h-[120px] rounded border border-neutral-200 bg-neutral-50/50 p-4"
              />
              <button
                type="button"
                onClick={handleGoBack}
                className="mt-2 text-sm font-medium text-amber-600 hover:text-amber-700"
              >
                Edit details
              </button>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                Billing address
              </h2>
              <div
                ref={billingAddressContainerRef}
                className="min-h-[120px] rounded border border-neutral-200 bg-neutral-50/50 p-4"
              />
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6">
              <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                Payment details
              </h2>
              <div
                ref={containerRef}
                className="min-h-[200px] rounded border border-neutral-200 bg-neutral-50/50 p-4"
              />
              <div className="mt-6 flex gap-4">
                <button
                  type="button"
                  onClick={handleGoBack}
                  className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Back to details
                </button>
                <button
                  type="button"
                  onClick={handlePay}
                  disabled={payLoading}
                  className="rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                >
                  {payLoading ? "Processing…" : "Pay now"}
                </button>
              </div>
            </div>
          </div>
          </CheckoutPaymentErrorBoundary>
          <div className="lg:w-80">
            <div className="sticky top-8 rounded-lg border border-neutral-200 bg-neutral-50 p-6">
              <CheckoutOrderSummary />
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-neutral-500">
          <Link href="/basket" className="text-amber-600 hover:text-amber-700">
            ← Back to basket
          </Link>
        </p>
      </div>
    );
  }

  if (!userLoaded) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-sm text-neutral-500">Loading…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-semibold text-neutral-900">
        Checkout
      </h1>
      <CheckoutStepper
        currentStep={step}
        onStepClick={handleStepClick}
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
        <div className="space-y-6">
          <div className="rounded-lg border border-neutral-200 bg-white p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleNextStep();
              }}
              className="space-y-4"
            >
              {step === 1 && (
                <>
                  <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                    1. Customer info
                  </h2>
                  <p className="mb-4 text-sm text-neutral-600">
                    UK only. All fields marked with * are required.
                  </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-neutral-700">
                    First name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, firstName: e.target.value }))
                    }
                    className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-neutral-700">
                    Last name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, lastName: e.target.value }))
                    }
                    className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Tax ID / VAT number
                </label>
                <input
                  type="text"
                  value={form.taxId}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, taxId: e.target.value }))
                  }
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                  placeholder="Required for delivery to some countries"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Company name
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      companyName: e.target.value,
                      address: { ...prev.address, companyName: e.target.value },
                    }))
                  }
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                  placeholder="Optional"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Customer type (for statistics)
                </label>
                <select
                  value={form.customerType}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      customerType: e.target.value,
                    }))
                  }
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                >
                  <option value="">— Select —</option>
                  {CUSTOMER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 flex items-center gap-2 text-sm font-medium text-neutral-700">
                  <input
                    type="checkbox"
                    checked={form.usageRightsConfirmed}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        usageRightsConfirmed: e.target.checked,
                      }))
                    }
                    className="rounded border-neutral-300"
                  />
                  <span>
                    I confirm I have the legal right to have any image or text I
                    upload printed or embroidered on garments{" "}
                    <span className="text-red-500">*</span>
                  </span>
                  <UsageRightsInfo />
                </label>
              </div>
              {formError && (
                <p className="text-sm text-red-600" role="alert">
                  {formError}
                </p>
              )}
              <div className="flex gap-4 pt-4">
                <Link
                  href="/basket"
                  className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Back to basket
                </Link>
                <button
                  type="submit"
                  className="rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700"
                >
                  Next
                </button>
              </div>
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="mb-4 text-lg font-semibold text-neutral-900">
                    2. Delivery address & delivery option
                  </h2>
              {isLoggedIn && savedAddresses.length > 0 && !showAddAddressForm && (
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-neutral-700">
                    Choose delivery address
                  </label>
                  <div className="space-y-2">
                    {savedAddresses.map((a) => (
                      <div
                        key={a.id}
                        className={`flex items-start justify-between gap-3 rounded-lg border-2 p-4 transition-colors ${
                          selectedSavedAddressId === a.id
                            ? "border-green-500 bg-green-50/50"
                            : "border-neutral-200 hover:border-neutral-300"
                        }`}
                      >
                        <label className="flex flex-1 cursor-pointer items-start gap-3">
                          <input
                            type="radio"
                            name="saved-address"
                            checked={selectedSavedAddressId === a.id}
                            onChange={() => {
                              setSelectedSavedAddressId(a.id);
                              const addr = toCheckoutAddress(a);
                              setForm((prev) => ({
                                ...prev,
                                address: {
                                  ...prev.address,
                                  line1: addr.line1,
                                  line2: addr.line2,
                                  city: addr.city,
                                  postcode: addr.postcode,
                                  country: addr.country,
                                  companyName: addr.companyName,
                                },
                                companyName: addr.companyName ?? prev.companyName,
                              }));
                            }}
                            className="mt-1 h-4 w-4"
                          />
                          <span className="text-sm text-neutral-700">
                            {formatAddress(a)}
                          </span>
                        </label>
                        <button
                          type="button"
                          onClick={async () => {
                            if (confirm("Delete this address?")) {
                              const ok = await deleteAddress(a.id);
                              if (ok && selectedSavedAddressId === a.id) {
                                setSelectedSavedAddressId(null);
                                const next = savedAddresses.find((x) => x.id !== a.id);
                                if (next) {
                                  const addr = toCheckoutAddress(next);
                                  setForm((prev) => ({
                                    ...prev,
                                    address: {
                                      ...prev.address,
                                      line1: addr.line1,
                                      line2: addr.line2,
                                      city: addr.city,
                                      postcode: addr.postcode,
                                      country: addr.country,
                                      companyName: addr.companyName,
                                    },
                                    companyName: addr.companyName ?? prev.companyName,
                                  }));
                                  setSelectedSavedAddressId(next.id);
                                }
                              }
                            }
                          }}
                          className="text-sm text-red-600 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                  {savedAddresses.length < 3 && (
                    <button
                      type="button"
                      onClick={() => setShowAddAddressForm(true)}
                      className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                    >
                      Add address
                    </button>
                  )}
                </div>
              )}
              {isLoggedIn && (savedAddresses.length === 0 || showAddAddressForm) && (
                <div className="space-y-4 rounded-lg border border-neutral-200 bg-neutral-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-700">
                      {showAddAddressForm ? "New address" : "Add your address"}
                    </span>
                    {showAddAddressForm && (
                      <button
                        type="button"
                        onClick={() => setShowAddAddressForm(false)}
                        className="text-sm text-neutral-600 hover:text-neutral-800"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700">
                      Company name
                    </label>
                    <input
                      type="text"
                      value={form.address.companyName ?? form.companyName ?? ""}
                      onChange={(e) => {
                        const v = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          companyName: v,
                          address: { ...prev.address, companyName: v || undefined },
                        }));
                      }}
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                      placeholder="Optional"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700">
                      Address line 1 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.address.line1}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          address: { ...prev.address, line1: e.target.value },
                        }))
                      }
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700">
                      Address line 2
                    </label>
                    <input
                      type="text"
                      value={form.address.line2 ?? ""}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            line2: e.target.value || undefined,
                          },
                        }))
                      }
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-neutral-700">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.address.city}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address: { ...prev.address, city: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-neutral-700">
                        Postcode <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.address.postcode}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            address: { ...prev.address, postcode: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700">
                      Country
                    </label>
                    <input
                      type="text"
                      value="United Kingdom"
                      readOnly
                      className="w-full rounded border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm text-neutral-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-neutral-700">
                      County (optional)
                    </label>
                    <input
                      type="text"
                      value={form.address.state ?? ""}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            state: e.target.value.trim() || undefined,
                          },
                        }))
                      }
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                      placeholder="e.g. Greater London"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      const err = validateStep2(form);
                      if (err) {
                        setFormError(err);
                        return;
                      }
                      setFormError(null);
                      const result = await saveAddress(form.address);
                      if (result.ok) {
                        setShowAddAddressForm(false);
                        if (result.id) setSelectedSavedAddressId(result.id);
                      } else {
                        setFormError("Failed to save address");
                      }
                    }}
                    className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    Save address
                  </button>
                </div>
              )}
              {!isLoggedIn && (
                <p className="text-sm text-neutral-600">
                  You will enter your delivery address in the next step (Stripe address form with autocomplete).
                </p>
              )}
              <div>
                <label className="mb-2 block text-sm font-medium text-neutral-700">
                  Delivery method <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label
                    className={`flex cursor-pointer items-center justify-between rounded-lg border-2 p-4 transition-colors ${
                      form.deliveryMethod === "economy"
                        ? "border-green-500 bg-green-50/50"
                        : "border-neutral-200 hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="delivery"
                        checked={form.deliveryMethod === "economy"}
                        onChange={() => {
                          setForm((prev) => ({
                            ...prev,
                            deliveryMethod: "economy",
                          }));
                          setShippingOption("economy");
                        }}
                        className="h-4 w-4"
                      />
                      <div>
                        <p className="font-medium text-neutral-900">Economy</p>
                        <p className="text-sm text-neutral-600">
                          Delivered on or before{" "}
                          {formatDeliveryDate(
                            new Date(),
                            DELIVERY_DAYS.economy
                          )}{" "}
                          · {DELIVERY_DAY_RANGE.economy}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold">£4.99</span>
                  </label>
                  <label
                    className={`flex cursor-pointer items-center justify-between rounded-lg border-2 p-4 transition-colors ${
                      form.deliveryMethod === "standard"
                        ? "border-green-500 bg-green-50/50"
                        : "border-neutral-200 hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="delivery"
                        checked={form.deliveryMethod === "standard"}
                        onChange={() => {
                          setForm((prev) => ({
                            ...prev,
                            deliveryMethod: "standard",
                          }));
                          setShippingOption("standard");
                        }}
                        className="h-4 w-4"
                      />
                      <div>
                        <p className="font-medium text-neutral-900">Standard</p>
                        <p className="text-sm text-neutral-600">
                          Delivered on or before{" "}
                          {formatDeliveryDate(
                            new Date(),
                            DELIVERY_DAYS.standard
                          )}{" "}
                          · {DELIVERY_DAY_RANGE.standard}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold">£5.79</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-neutral-700">
                  Order notes / Courier instructions
                </label>
                <textarea
                  value={form.orderNotes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, orderNotes: e.target.value }))
                  }
                  rows={3}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                  placeholder="e.g. Leave in safe place, ring doorbell..."
                />
              </div>
              {formError && (
                <p className="text-sm text-red-600" role="alert">
                  {formError}
                </p>
              )}
              <div className="flex gap-4 pt-4">
                <Link
                  href="/basket"
                  className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Back to basket
                </Link>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  disabled={
                    isLoggedIn &&
                    savedAddresses.length > 0 &&
                    !showAddAddressForm &&
                    !selectedSavedAddressId
                  }
                >
                  Continue to payment
                </button>
              </div>
                </>
              )}
            </form>
          </div>
        </div>

        <div className="lg:w-80">
          <div className="sticky top-8 rounded-lg border border-neutral-200 bg-neutral-50 p-6">
            <CheckoutOrderSummary />
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-neutral-500">
        <Link href="/basket" className="text-amber-600 hover:text-amber-700">
          ← Back to basket
        </Link>
      </p>
    </div>
  );
}
