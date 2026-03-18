"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function ProfileSettingsForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [alternativePhone, setAlternativePhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/editor/start");
        return;
      }
      const u = session.user;
      const m = (u.user_metadata ?? {}) as Record<string, string>;
      setEmail(u.email ?? "");
      setFirstName(m.first_name ?? "");
      setLastName(m.last_name ?? "");
      setPhone(m.phone ?? "");
      setAlternativePhone(m.alternative_phone ?? "");
      setLoading(false);
    });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        data: {
          first_name: firstName.trim() || undefined,
          last_name: lastName.trim() || undefined,
          phone: phone.trim() || undefined,
          alternative_phone: alternativePhone.trim() || undefined,
        },
      });
      if (error) throw error;
      setMessage({ type: "success", text: "Account information updated." });
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to update",
      });
    } finally {
      setSaving(false);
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
      <h1 className="mb-8 text-2xl font-bold text-neutral-900">Edit Account Details</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="min-w-[140px] text-sm text-neutral-700">
            First Name: <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          />
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="min-w-[140px] text-sm text-neutral-700">
            Last Name: <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          />
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="min-w-[140px] text-sm text-neutral-700">
            Email Address: <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={email}
            disabled
            className="flex-1 rounded border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm text-neutral-600"
          />
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="min-w-[140px] text-sm text-neutral-700">
            Mobile Telephone: <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          />
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <label className="min-w-[140px] text-sm text-neutral-700">
            Alternative Number:
          </label>
          <input
            type="tel"
            value={alternativePhone}
            onChange={(e) => setAlternativePhone(e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
          />
        </div>

        {message && (
          <p
            className={`text-sm ${
              message.type === "success" ? "text-green-600" : "text-red-600"
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="flex gap-4 pt-4">
          <Link
            href="/profile"
            className="inline-flex items-center justify-center rounded border border-neutral-800 bg-white px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-neutral-900 hover:bg-neutral-50"
          >
            Back
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded bg-teal-600 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white hover:bg-teal-700 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Continue"}
          </button>
        </div>
      </form>
    </div>
  );
}
