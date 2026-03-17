"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Form from "next/form";
import { useSearchParams } from "next/navigation";

export default function Search({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const searchParams = useSearchParams();

  return (
    <Form
      action="/search"
      className="w-max-[550px] relative w-full lg:w-80 xl:w-full"
    >
      <input
        key={searchParams?.get("q")}
        type="text"
        name="q"
        placeholder="What are you looking for?"
        autoComplete="off"
        defaultValue={searchParams?.get("q") || ""}
        className="w-full rounded-lg border border-neutral-300 bg-neutral-100 px-4 py-2.5 pr-10 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
      />
      <div className="pointer-events-none absolute right-0 top-0 flex h-full items-center pr-3">
        <MagnifyingGlassIcon className="h-5 w-5 text-neutral-500" />
      </div>
    </Form>
  );
}

export function SearchSkeleton({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <form className="w-max-[550px] relative w-full lg:w-80 xl:w-full">
      <input
        placeholder="What are you looking for?"
        className="w-full rounded-lg border bg-white px-4 py-2 text-sm text-black placeholder:text-neutral-500"
      />
      <div className="absolute right-0 top-0 mr-3 flex h-full items-center">
        <MagnifyingGlassIcon className="h-4 text-neutral-500" />
      </div>
    </form>
  );
}
