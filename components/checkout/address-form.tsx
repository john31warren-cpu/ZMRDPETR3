"use client";

import { useState } from "react";
import type { CheckoutAddress } from "components/checkout/checkout-context";

type AddressFormProps = {
  initialAddress?: CheckoutAddress | null;
  onSave: (addr: CheckoutAddress) => void;
  onCancel?: () => void;
  showCompanyName?: boolean;
};

const emptyAddress: CheckoutAddress = {
  firstName: "",
  lastName: "",
  line1: "",
  line2: "",
  city: "",
  postcode: "",
  country: "United Kingdom",
};

export function AddressForm({
  initialAddress,
  onSave,
  onCancel,
  showCompanyName = false,
}: AddressFormProps) {
  const [form, setForm] = useState<CheckoutAddress>(() => {
    const base = initialAddress ?? emptyAddress;
    return { ...base, country: "United Kingdom" };
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.line1.trim() || !form.city.trim() || !form.postcode.trim()) {
      return;
    }
    onSave({ ...form, country: "United Kingdom" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {showCompanyName && (
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Company Name
          </label>
          <input
            type="text"
            value={form.companyName ?? ""}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, companyName: e.target.value }))
            }
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            placeholder="e.g. John and Van services ltd"
          />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            First Name <span className="text-red-500">*</span>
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
            Last Name <span className="text-red-500">*</span>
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
          Address Line 1 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.line1}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, line1: e.target.value }))
          }
          className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
          placeholder="Street address"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-neutral-700">
          Address Line 2
        </label>
        <input
          type="text"
          value={form.line2 ?? ""}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, line2: e.target.value || undefined }))
          }
          className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
          placeholder="Apartment, suite, etc. (optional)"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            City <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.city}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, city: e.target.value }))
            }
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-neutral-700">
            Postcode <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.postcode}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, postcode: e.target.value }))
            }
            className="w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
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
      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Save address
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export function formatAddress(addr: CheckoutAddress): string {
  const parts = [
    addr.companyName,
    [addr.firstName, addr.lastName].filter(Boolean).join(" "),
    addr.line1,
    addr.line2,
    [addr.city, addr.postcode].filter(Boolean).join(", "),
    addr.country,
  ].filter(Boolean);
  return parts.join("\n");
}
