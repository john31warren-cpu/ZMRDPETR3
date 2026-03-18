"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "lib/supabase/client";
import type { CheckoutAddress } from "components/checkout/checkout-context";

export type SavedAddress = {
  id: string;
  label: string | null;
  line1: string;
  line2: string | null;
  city: string;
  postcode: string;
  country: string;
  company_name: string | null;
  is_default: boolean;
};

function toCheckoutAddress(a: SavedAddress): CheckoutAddress {
  return {
    firstName: "",
    lastName: "",
    line1: a.line1,
    line2: a.line2 ?? undefined,
    city: a.city,
    postcode: a.postcode,
    country: a.country === "GB" || a.country === "England" ? "United Kingdom" : a.country,
    companyName: a.company_name ?? undefined,
  };
}

function formatAddress(a: SavedAddress): string {
  const parts = [a.line1, a.line2, a.city, a.postcode].filter(Boolean);
  return parts.join(", ");
}

export function useCheckoutAddresses() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        setLoading(false);
        return;
      }
      setAccessToken(session.access_token);
    });
  }, []);

  const fetchAddresses = useCallback(async () => {
    if (!accessToken) return;
    try {
      const res = await fetch("/api/user/addresses", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) return;
      const json = await res.json();
      setAddresses(json.addresses ?? []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) {
      setLoading(false);
      return;
    }
    fetchAddresses();
  }, [accessToken, fetchAddresses]);

  const saveAddress = useCallback(
    async (addr: CheckoutAddress): Promise<{ ok: boolean; id?: string }> => {
      if (!accessToken) return { ok: false };
      try {
        const res = await fetch("/api/user/addresses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            line1: addr.line1,
            line2: addr.line2 || undefined,
            city: addr.city,
            postcode: addr.postcode,
            country: addr.country === "United Kingdom" || addr.country === "England" ? "GB" : addr.country,
            company_name: addr.companyName || undefined,
          }),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok) return { ok: false };
        await fetchAddresses();
        return { ok: true, id: json.address?.id };
      } catch {
        return { ok: false };
      }
    },
    [accessToken, fetchAddresses]
  );

  const deleteAddress = useCallback(
    async (id: string): Promise<boolean> => {
      if (!accessToken) return false;
      try {
        const res = await fetch(`/api/user/addresses/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (!res.ok) return false;
        await fetchAddresses();
        return true;
      } catch {
        return false;
      }
    },
    [accessToken, fetchAddresses]
  );

  return {
    isLoggedIn: !!accessToken,
    addresses,
    loading,
    toCheckoutAddress,
    formatAddress,
    saveAddress,
    deleteAddress,
    refetch: fetchAddresses,
  };
}
