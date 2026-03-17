"use client";

import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutRegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [companyName, setCompanyName] = useState("");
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

    if (!line1.trim() || !city.trim() || !postcode.trim()) {
      setError("Address (line 1, city, postcode) is required");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            phone: phone.trim(),
            company_name: companyName.trim() || null,
          },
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

      if (data.user && !data.session) {
        router.push("/checkout/start?verified=pending");
        return;
      }

      if (data.session) {
        const res = await fetch("/api/user/addresses", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.session.access_token}`,
          },
          body: JSON.stringify({
            line1: line1.trim(),
            line2: line2.trim() || undefined,
            city: city.trim(),
            postcode: postcode.trim(),
            country: "GB",
            company_name: companyName.trim() || undefined,
            is_default: true,
          }),
        });
        if (!res.ok) {
          const json = await res.json().catch(() => ({}));
          setError(json?.error ?? "Failed to save address");
          setLoading(false);
          return;
        }
      }

      router.push("/checkout");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-neutral-700">Home</Link>
        <span className="mx-2">→</span>
        <Link href="/basket" className="hover:text-neutral-700">Basket</Link>
        <span className="mx-2">→</span>
        <Link href="/checkout/start" className="hover:text-neutral-700">Checkout</Link>
        <span className="mx-2">→</span>
        <span className="text-neutral-900">Sign up</span>
      </nav>

      <h1 className="text-2xl font-semibold text-neutral-900">Create account</h1>
      <p className="mt-1 text-sm text-neutral-600">
        Register to save addresses and access order history.
      </p>

      <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-neutral-700">
            First name <span className="text-red-500">*</span>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
              required
              disabled={loading}
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            Last name <span className="text-red-500">*</span>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
              required
              disabled={loading}
            />
          </label>
        </div>
        <label className="block text-sm font-medium text-neutral-700">
          Email <span className="text-red-500">*</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
            disabled={loading}
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Phone <span className="text-red-500">*</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
            disabled={loading}
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Company name
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            placeholder="Optional"
            disabled={loading}
          />
        </label>

        <div className="mt-4 border-t border-neutral-200 pt-4">
          <h2 className="mb-3 text-base font-semibold text-neutral-900">Delivery address</h2>
          <label className="block text-sm font-medium text-neutral-700">
            Address line 1 <span className="text-red-500">*</span>
            <input
              type="text"
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
              required
              disabled={loading}
            />
          </label>
          <label className="mt-3 block text-sm font-medium text-neutral-700">
            Address line 2
            <input
              type="text"
              value={line2}
              onChange={(e) => setLine2(e.target.value)}
              className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
              disabled={loading}
            />
          </label>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-neutral-700">
              City <span className="text-red-500">*</span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                required
                disabled={loading}
              />
            </label>
            <label className="block text-sm font-medium text-neutral-700">
              Postcode <span className="text-red-500">*</span>
              <input
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
                required
                disabled={loading}
              />
            </label>
          </div>
        </div>

        <label className="mt-4 block text-sm font-medium text-neutral-700">
          Password <span className="text-red-500">*</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
            minLength={6}
            disabled={loading}
          />
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Confirm password <span className="text-red-500">*</span>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2 text-sm"
            required
            disabled={loading}
          />
        </label>

        {error && (
          <p className="text-sm text-red-600" role="alert">{error}</p>
        )}
        <button
          type="submit"
          className="mt-2 rounded bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-500 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-600">
        Already have an account?{" "}
        <Link href="/checkout/start" className="font-medium text-teal-600 hover:text-teal-700">
          Sign in
        </Link>
      </p>
    </div>
  );
}
