import CartModal from "components/cart/modal";
import LogoSquare from "components/logo-square";
import { getMenu, isShopifyConfigured } from "lib/shopify";
import { Menu } from "lib/shopify/types";
import { ShoppingBagIcon, TruckIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu, { type UtilityLink } from "./mobile-menu";
import MoreCategoriesDropdown from "./more-categories-dropdown";
import ProfileIcon from "./profile-icon";
import ScrollAwareHeader from "./scroll-aware-header";
import Search, { SearchSkeleton } from "./search";

const { SITE_NAME } = process.env;

const UTILITY_LINKS: UtilityLink[] = [
  { label: "Bulk / 100+ wearers?", path: "/bulk" },
  { label: "Track order", path: "/profile" },
  { label: "Editor", path: "/editor/start" },
];

type NavLink = { title: string; path: string };

const PRIMARY_LINKS: NavLink[] = [
  { title: "All products", path: "/all-products" },
  { title: "T-shirts", path: "/category/t-shirts" },
  { title: "Polo shirts", path: "/category/polo-shirts" },
  { title: "Hoodies", path: "/category/hoodies" },
  { title: "Jackets", path: "/category/jackets" },
  { title: "Caps & hats", path: "/category/caps-and-hats" },
  { title: "Hi vis", path: "/category/hi-vis" },
  { title: "Trousers", path: "/category/trousers" },
];

const MORE_CATEGORIES_LINKS: NavLink[] = [
  { title: "Tunics", path: "/category/tunics" },
  { title: "Aprons", path: "/category/aprons" },
  { title: "Chefs", path: "/category/chefs" },
  { title: "Scrubs", path: "/category/scrubs" },
  { title: "Shirts", path: "/category/shirts" },
  { title: "Tabards", path: "/category/tabards" },
  { title: "PPE", path: "/category/ppe" },
  { title: "Women's", path: "/category/womens" },
];

const REST_LINKS: NavLink[] = [{ title: "Help & advice", path: "/help" }];

/** Build main nav: primary + more categories (dropdown) + rest + CMS items. */
function buildMainNav(menu: Menu[]) {
  const allPaths = new Set([
    ...PRIMARY_LINKS.map((l) => l.path),
    ...MORE_CATEGORIES_LINKS.map((l) => l.path),
    ...REST_LINKS.map((l) => l.path),
  ]);
  const fromMenu = menu
    .filter((item) => !allPaths.has(item.path))
    .map((item) => ({ title: item.title, path: item.path }));

  const rest = [...REST_LINKS, ...fromMenu];
  const fullMenu: NavLink[] = [
    ...PRIMARY_LINKS,
    ...MORE_CATEGORIES_LINKS,
    ...rest,
  ];
  return { primary: PRIMARY_LINKS, moreCategories: MORE_CATEGORIES_LINKS, rest, fullMenu };
}

export async function Navbar() {
  const menu = isShopifyConfigured()
    ? await getMenu("next-js-frontend-header-menu").catch((err) => {
        console.error("[Navbar] Shopify getMenu failed:", err);
        return [];
      })
    : [];
  const { primary, moreCategories, rest, fullMenu } = buildMainNav(menu);

  return (
    <ScrollAwareHeader>
      <header className="flex flex-col bg-white">
        {/* Top bar: black background - logo | nav links | search | icons */}
        <div className="flex items-center justify-between gap-4 bg-neutral-900 px-4 py-3 md:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-4 md:flex-initial md:gap-6">
            <div className="flex shrink-0 md:hidden">
              <Suspense fallback={null}>
                <MobileMenu
                  menu={fullMenu}
                  utilityLinks={UTILITY_LINKS}
                  variant="dark"
                />
              </Suspense>
            </div>
            <Link
              href="/"
              prefetch={true}
              className="flex shrink-0 items-center gap-2 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
              aria-label={`${SITE_NAME ?? "Home"} – go to homepage`}
            >
              <LogoSquare variant="dark" />
              {SITE_NAME ? (
                <span className="hidden text-sm font-semibold text-white sm:inline">
                  {SITE_NAME}
                </span>
              ) : null}
            </Link>

            {/* Phone + Contact */}
            <div className="flex items-center gap-4 md:gap-5">
              <a
                href="tel:08000122602"
                className="rounded-md border-2 border-amber-400 bg-amber-400 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-amber-300 hover:border-amber-300"
              >
                0800 012 2602
              </a>
              <Link
                href="/contact"
                prefetch={true}
                className="text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Search - prominent white input */}
          <div className="hidden flex-1 justify-center px-4 md:flex">
            <Suspense fallback={<SearchSkeleton variant="dark" />}>
              <Search variant="dark" />
            </Suspense>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            {UTILITY_LINKS.map(({ label, path }) => (
              <Link
                key={path}
                href={path}
                prefetch={true}
                className="hidden rounded-md px-2 py-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white sm:block"
              >
                {label}
              </Link>
            ))}
            <ProfileIcon variant="dark" />
            <CartModal variant="dark" />
          </div>
        </div>

        {/* Second bar: white background - category navigation + delivery info */}
        <nav
          className="flex items-center justify-between gap-4 border-b border-neutral-200 bg-white px-4 py-3 md:px-6 md:py-4"
          aria-label="Category navigation"
        >
          <ul className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto scrollbar-hide md:gap-4 md:overflow-visible">
            {primary.map(({ title, path }) => (
              <li key={path} className="shrink-0">
                <Link
                  href={path}
                  prefetch={true}
                  className="block rounded-lg px-4 py-2.5 text-base font-medium text-neutral-700 underline-offset-4 transition-colors hover:bg-neutral-100 hover:text-neutral-900 hover:underline"
                >
                  {title}
                </Link>
              </li>
            ))}
            <MoreCategoriesDropdown items={moreCategories} />
            {rest.map(({ title, path }) => (
              <li key={path} className="shrink-0">
                <Link
                  href={path}
                  prefetch={true}
                  className="block rounded-lg px-4 py-2.5 text-base font-medium text-neutral-700 underline-offset-4 transition-colors hover:bg-neutral-100 hover:text-neutral-900 hover:underline"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden shrink-0 items-center gap-6 md:flex">
            <div className="flex items-center gap-2">
              <ShoppingBagIcon className="h-5 w-5 text-amber-500" strokeWidth={1.5} aria-hidden />
              <span className="text-sm font-medium text-neutral-800">No Minimum Order</span>
            </div>
            <div className="flex items-center gap-2">
              <TruckIcon className="h-5 w-5 text-amber-500" strokeWidth={1.5} aria-hidden />
              <span className="text-sm font-medium text-neutral-800">Free delivery over £99.00</span>
            </div>
          </div>
        </nav>
      </header>
    </ScrollAwareHeader>
  );
}
