"use client";

import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type SearchParams = Record<string, string | string[] | undefined>;

type EditorStartSignUpFormProps = {
  searchParams: SearchParams;
};

function buildEditorHref(searchParams: SearchParams): string {
  const params = new URLSearchParams();
  const keys = ["lineId", "sku", "productSlug", "color", "type"] as const;
  for (const key of keys) {
    const value = searchParams[key];
    if (typeof value === "string" && value.trim().length > 0) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  return query ? `/editor/customisations?${query}` : "/editor/customisations";
}

export function EditorStartSignUpForm({ searchParams }: EditorStartSignUpFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { first_name: firstName.trim() || undefined },
        },
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (data?.user?.identities?.length === 0) {
        setError("An account with this email already exists.");
        setLoading(false);
        return;
      }

      const redirectTo = buildEditorHref(searchParams);

      if (data.user && !data.session) {
        router.push("/editor/start?verified=pending");
      } else {
        router.push(redirectTo);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <label className="min-w-[140px] text-sm text-neutral-700">
          First Name: <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          placeholder=""
          disabled={loading}
        />
      </div>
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
          Choose a Password: <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          placeholder=""
          required
          minLength={6}
          disabled={loading}
        />
      </div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <label className="min-w-[140px] text-sm text-neutral-700">
          Confirm Password: <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          placeholder=""
          required
          disabled={loading}
        />
      </div>
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
      <div className="flex justify-center pt-2">
        <button
          type="submit"
          className="w-full rounded bg-amber-400 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-neutral-900 shadow-sm transition-colors hover:bg-amber-300 disabled:opacity-60 sm:w-auto"
          disabled={loading}
        >
          {loading ? "Creating…" : "Create Account"}
        </button>
      </div>
    </form>
  );
}
