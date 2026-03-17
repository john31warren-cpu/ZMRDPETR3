"use client";

import { useRouter } from "next/navigation";

export function ProceedToCheckoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.push("/basket")}
      className="inline-flex items-center justify-center rounded bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
    >
      Proceed to checkout
    </button>
  );
}
