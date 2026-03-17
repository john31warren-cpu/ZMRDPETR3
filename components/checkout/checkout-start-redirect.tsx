"use client";

import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Status = "checking" | "redirecting" | "ready";

export function CheckoutStartRedirect() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setStatus("redirecting");
        router.push("/checkout");
      } else {
        setStatus("ready");
      }
    });
  }, [router]);

  if (status === "ready") {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm"
      aria-live="polite"
      aria-busy="true"
    >
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600"
        aria-hidden
      />
    </div>
  );
}
