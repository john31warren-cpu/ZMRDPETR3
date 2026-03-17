"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== "undefined" ? window.location.origin : ""}/auth/reset-password`,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-neutral-900">Check your email</h1>
          <p className="mt-2 text-sm text-neutral-600">
            We&apos;ve sent a password reset link to {email}.
          </p>
          <Link
            href="/editor/start"
            className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            ← Back to Quick Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-neutral-900">Reset password</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Enter your email and we&apos;ll send you a link to reset your password.
        </p>

        <form className="mt-6 flex flex-col gap-3" onSubmit={handleSubmit}>
          <label className="text-sm text-neutral-700">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              placeholder="you@example.com"
              required
              disabled={loading}
            />
          </label>
          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="inline-flex justify-center rounded bg-amber-400 px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-amber-300 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Sending…" : "Send reset link"}
          </button>
        </form>

        <Link
          href="/editor/start"
          className="mt-4 inline-block text-sm text-neutral-600 hover:text-neutral-900"
        >
          ← Back to Quick Sign In
        </Link>
      </div>
    </div>
  );
}
