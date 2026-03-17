"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export type NavLink = { title: string; path: string };

type MoreCategoriesDropdownProps = {
  items: NavLink[];
};

export default function MoreCategoriesDropdown({ items }: MoreCategoriesDropdownProps) {
  return (
    <li className="group/more relative shrink-0">
      <button
        type="button"
        className="flex items-center gap-1 rounded-lg px-4 py-2.5 text-base font-medium text-neutral-700 underline-offset-4 transition-colors hover:bg-neutral-100 hover:text-neutral-900 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
        aria-label="More categories"
        aria-haspopup="true"
        aria-expanded="false"
      >
        More categories
        <ChevronDownIcon className="h-4 w-4" aria-hidden />
      </button>
      <div className="absolute left-0 top-full z-50 hidden pt-1 group-hover/more:block">
        <div className="min-w-[12rem] rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
          {items.map(({ title, path }) => (
            <Link
              key={path}
              href={path}
              prefetch={true}
              className="block px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
            >
              {title}
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}
