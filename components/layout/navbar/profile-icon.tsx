"use client";

import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import { createClient } from "lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

export default function ProfileIcon({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    const init = async () => {
      const {
        data: { user: u },
      } = await supabase.auth.getUser();
      setUser(u);
      setLoading(false);
    };

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/editor/start");
  };

  const isDark = variant === "dark";
  const darkClasses =
    "border-white/30 text-white hover:border-white/50 hover:bg-white/10 focus:ring-amber-400 focus:ring-offset-neutral-900";
  const lightClasses =
    "border-neutral-200 text-black hover:border-neutral-300 hover:bg-neutral-50 focus:ring-teal-500 focus:ring-offset-2";

  if (loading) {
    return (
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border ${
          isDark ? "border-white/30 text-white/60" : "border-neutral-200 text-neutral-400"
        }`}
        aria-hidden
      >
        <UserCircleIcon className="h-4 w-4" />
      </div>
    );
  }

  if (!user) {
    return (
      <Link
        href="/editor/start"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors ${
          isDark ? darkClasses : lightClasses
        }`}
        aria-label="Account – Sign in"
      >
        <UserCircleIcon className="h-4 w-4" />
      </Link>
    );
  }

  return (
    <Menu as="div" className="relative">
      <MenuButton
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors ${
          isDark ? darkClasses : lightClasses
        }`}
        aria-label="Account"
      >
        <UserCircleIcon className="h-4 w-4" />
      </MenuButton>
      <MenuItems
        anchor="bottom end"
        className="z-50 mt-2 min-w-[10rem] rounded-md border border-neutral-200 bg-white py-1 shadow-lg outline-none"
      >
        <MenuItem>
          <Link
            href="/profile"
            className="block px-4 py-2 text-left text-sm font-medium text-neutral-900 hover:bg-neutral-50"
          >
            My Account
          </Link>
        </MenuItem>
        <MenuItem>
          <Link
            href="/profile/orders"
            className="block px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
          >
            My orders
          </Link>
        </MenuItem>
        <MenuItem>
          <button
            type="button"
            onClick={handleSignOut}
            className="block w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
          >
            Sign out
          </button>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
}
