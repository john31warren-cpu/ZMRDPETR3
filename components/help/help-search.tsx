"use client";

import { useCallback, useRef, useState } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

type Category = {
  title: string;
  href: string;
  description: string;
  anchorId?: string;
};

function getCategoryId(cat: Category): string {
  if (cat.anchorId) return cat.anchorId;
  return (
    "help-" +
    cat.title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export function HelpSearch({
  placeholder,
  categories,
}: {
  placeholder: string;
  categories: readonly Category[];
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const q = query.trim().toLowerCase();
      if (!q) return;

      // Find first category that matches
      const match = categories.find(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
      if (match) {
        const id = getCategoryId(match);
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      inputRef.current?.blur();
    },
    [query, categories]
  );

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border-2 border-neutral-700 bg-white px-5 py-4 pr-12 text-base text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
        aria-label="Search help articles"
      />
      <button
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1.5 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
        aria-label="Search"
      >
        <MagnifyingGlassIcon className="h-6 w-6" strokeWidth={1.5} />
      </button>
    </form>
  );
}
