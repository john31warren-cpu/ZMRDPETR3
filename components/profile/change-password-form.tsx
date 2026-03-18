"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function ChangePasswordForm() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordHint, setPasswordHint] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/editor/start");
        return;
      }
      setUserEmail(session.user.email ?? "");
      const m = (session.user.user_metadata ?? {}) as Record<string, string>;
      setPasswordHint(m.password_hint ?? "");
      setLoading(false);
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: userEmail,
        password: currentPassword,
      });
      if (signInError) {
        setError("Current password is incorrect.");
        setSubmitting(false);
        return;
      }
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
        data: {
          password_hint: passwordHint.trim() || undefined,
        },
      });
      if (updateError) throw updateError;
      setSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-neutral-900">My Password</h1>

      {success ? (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-800">
          Your password has been changed successfully.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <label className="min-w-[140px] text-sm text-neutral-700">
              Current Password:
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </div>

          <hr className="border-neutral-200" />

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <label className="min-w-[140px] text-sm text-neutral-700">
              New Password:
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <label className="min-w-[140px] text-sm text-neutral-700">
              Password Confirmation:
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <label className="min-w-[140px] text-sm text-neutral-700">
              Password Hint:
            </label>
            <input
              type="text"
              value={passwordHint}
              onChange={(e) => setPasswordHint(e.target.value)}
              placeholder="Optional. Will be shown if you forget your password."
              className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm text-neutral-600 placeholder:text-neutral-400 outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-4 pt-4">
            <Link
              href="/profile"
              className="inline-flex items-center justify-center rounded border border-neutral-800 bg-white px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-neutral-900 hover:bg-neutral-50"
            >
              Back
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded bg-teal-600 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white hover:bg-teal-700 disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Continue"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
