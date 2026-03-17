"use client";

export function FooterNewsletterForm() {
  return (
    <form
      action="#"
      method="post"
      className="flex gap-2"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="Enter your email address"
        className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
      />
      <button
        type="submit"
        className="shrink-0 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-neutral-900 transition-colors hover:bg-amber-300"
      >
        Subscribe →
      </button>
    </form>
  );
}
