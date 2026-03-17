"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Fragment, Suspense, useEffect, useState } from "react";
import Search, { SearchSkeleton } from "./search";

export type NavLink = { title: string; path: string };
export type UtilityLink = { label: string; path: string };

type MobileMenuProps = {
  menu: NavLink[];
  utilityLinks: UtilityLink[];
  variant?: "light" | "dark";
};

export default function MobileMenu({
  menu,
  utilityLinks,
  variant = "light",
}: MobileMenuProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const openMobileMenu = () => setIsOpen(true);
  const closeMobileMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, searchParams]);

  return (
    <>
      <button
        onClick={openMobileMenu}
        aria-label="Open mobile menu"
        className={
          variant === "dark"
            ? "flex h-11 w-11 items-center justify-center rounded-md border border-white/30 text-white transition-colors hover:border-white/50 hover:bg-white/10"
            : "flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-black transition-colors hover:bg-neutral-50"
        }
      >
        <Bars3Icon className="h-5 w-5" />
      </button>
      <Transition show={isOpen}>
        <Dialog onClose={closeMobileMenu} className="relative z-50" aria-label="Mobile menu">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-[-100%]"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-[-100%]"
          >
            <Dialog.Panel className="fixed bottom-0 left-0 right-0 top-0 flex h-full w-full flex-col bg-white pb-6">
              <div className="flex flex-col p-4">
                <button
                  className="mb-4 flex h-11 w-11 items-center justify-center self-end rounded-md border border-neutral-200 text-black transition-colors hover:bg-neutral-50"
                  onClick={closeMobileMenu}
                  aria-label="Close mobile menu"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>

                <div className="mb-6 w-full">
                  <Suspense fallback={<SearchSkeleton />}>
                    <Search />
                  </Suspense>
                </div>

                <div className="mb-4 flex flex-col gap-2 border-b border-neutral-200 pb-4">
                  {utilityLinks.map(({ label, path }) => (
                    <Link
                      key={path}
                      href={path}
                      prefetch={true}
                      onClick={closeMobileMenu}
                      className="rounded-md py-2 text-sm font-medium text-neutral-600 hover:text-teal-600"
                    >
                      {label}
                    </Link>
                  ))}
                </div>

                <ul className="flex flex-col gap-1">
                  {menu.map(({ title, path }) => (
                    <li key={path}>
                      <Link
                        href={path}
                        prefetch={true}
                        onClick={closeMobileMenu}
                        className="block rounded-md py-3 text-base font-medium text-neutral-800 transition-colors hover:text-teal-600"
                      >
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}
