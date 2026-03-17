"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "checkout-addresses";

export type CheckoutAddress = {
  companyName?: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  city: string;
  postcode: string;
  country: string;
  state?: string;
};

import {
  SHIPPING_PRICES,
  type ShippingOption,
} from "lib/checkout/constants";

export type { ShippingOption };

function loadFromStorage(): {
  delivery: CheckoutAddress | null;
  billing: CheckoutAddress | null;
  shipping: ShippingOption;
} {
  if (typeof globalThis.window === "undefined") {
    return { delivery: null, billing: null, shipping: "standard" };
  }
  try {
    const raw = globalThis.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { delivery: null, billing: null, shipping: "standard" };
    const parsed = JSON.parse(raw);
    return {
      delivery: parsed.delivery ?? null,
      billing: parsed.billing ?? null,
      shipping: parsed.shipping === "economy" ? "economy" : "standard",
    };
  } catch {
    return { delivery: null, billing: null, shipping: "standard" };
  }
}

function saveToStorage(data: {
  delivery: CheckoutAddress | null;
  billing: CheckoutAddress | null;
  shipping: ShippingOption;
}) {
  if (typeof globalThis.window === "undefined") return;
  try {
    globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

type CheckoutContextType = {
  deliveryAddress: CheckoutAddress | null;
  billingAddress: CheckoutAddress | null;
  shippingOption: ShippingOption;
  setDeliveryAddress: (addr: CheckoutAddress | null) => void;
  setBillingAddress: (addr: CheckoutAddress | null) => void;
  setShippingOption: (opt: ShippingOption) => void;
  shippingPrice: number;
  clearCheckout: () => void;
};

const CheckoutContext = createContext<CheckoutContextType | undefined>(
  undefined
);

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const [deliveryAddress, setDeliveryAddressState] =
    useState<CheckoutAddress | null>(null);
  const [billingAddress, setBillingAddressState] =
    useState<CheckoutAddress | null>(null);
  const [shippingOption, setShippingOptionState] =
    useState<ShippingOption>("standard");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadFromStorage();
    setDeliveryAddressState(loaded.delivery);
    setBillingAddressState(loaded.billing);
    setShippingOptionState(loaded.shipping);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage({
      delivery: deliveryAddress,
      billing: billingAddress,
      shipping: shippingOption,
    });
  }, [hydrated, deliveryAddress, billingAddress, shippingOption]);

  const setDeliveryAddress = useCallback((addr: CheckoutAddress | null) => {
    setDeliveryAddressState(addr);
  }, []);

  const setBillingAddress = useCallback((addr: CheckoutAddress | null) => {
    setBillingAddressState(addr);
  }, []);

  const setShippingOption = useCallback((opt: ShippingOption) => {
    setShippingOptionState(opt);
  }, []);

  const shippingPrice = SHIPPING_PRICES[shippingOption];

  const clearCheckout = useCallback(() => {
    setDeliveryAddressState(null);
    setBillingAddressState(null);
    setShippingOptionState("standard");
    if (typeof globalThis.window !== "undefined") {
      globalThis.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo(
    () => ({
      deliveryAddress,
      billingAddress,
      shippingOption,
      setDeliveryAddress,
      setBillingAddress,
      setShippingOption,
      shippingPrice,
      clearCheckout,
    }),
    [
      deliveryAddress,
      billingAddress,
      shippingOption,
      setDeliveryAddress,
      setBillingAddress,
      setShippingOption,
      shippingPrice,
      clearCheckout,
    ]
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (ctx === undefined) {
    throw new Error("useCheckout must be used within CheckoutProvider");
  }
  return ctx;
}

export { SHIPPING_PRICES };
