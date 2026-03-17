"use client";

import { useState } from "react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      className="w-full bg-neutral-100 px-4 py-10 md:px-6 md:py-12"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto max-w-md text-center">
        <h2
          id="newsletter-heading"
          className="text-xl font-semibold text-neutral-900 md:text-2xl"
        >
          Stay updated
        </h2>
        <p className="mt-2 text-sm text-neutral-600">
          Subscribe for discounts and new products.
        </p>

        {submitted ? (
          <p className="mt-6 text-sm font-medium text-amber-600">
            Thanks for subscribing.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email"
              required
              className="min-w-0 flex-1 rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="shrink-0 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
