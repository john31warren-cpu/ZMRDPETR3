"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type EditorStartSignInFormProps = {
  editorHref: string;
};

export function EditorStartSignInForm({ editorHref }: EditorStartSignInFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push(editorHref);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <label className="min-w-[140px] text-sm text-neutral-700">
          Email Address: <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          placeholder=""
          required
          disabled={loading}
        />
      </div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <label className="min-w-[140px] text-sm text-neutral-700">
          Password: <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          placeholder=""
          required
          disabled={loading}
        />
      </div>
      <p className="text-sm">
        <Link
          href="/auth/forgot-password"
          className="text-blue-600 hover:text-blue-700"
        >
          Forgotten or don&apos;t know your password?
        </Link>
      </p>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-center pt-2">
        <button
          type="submit"
          className="w-full rounded bg-teal-600 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-teal-500 disabled:opacity-60 sm:w-auto"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </div>
    </form>
  );
}
