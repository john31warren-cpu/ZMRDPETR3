"use client";

import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Status = "checking" | "redirecting" | "ready";

type EditorStartRedirectProps = {
  editorHref: string;
};

export function EditorStartRedirect({ editorHref }: EditorStartRedirectProps) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setStatus("redirecting");
        router.push(editorHref);
      } else {
        setStatus("ready");
      }
    });
  }, [editorHref, router]);

  if (status === "ready") {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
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
