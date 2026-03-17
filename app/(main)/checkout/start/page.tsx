import Link from "next/link";
import { CheckoutStartRedirect } from "components/checkout/checkout-start-redirect";
import { CheckoutStartSignInForm } from "components/checkout/checkout-start-sign-in-form";

type SearchParams = Record<string, string | string[] | undefined>;

type StartPageProps = {
  searchParams: Promise<SearchParams> | SearchParams;
};

export default async function CheckoutStartPage(props: StartPageProps) {
  const resolved = await props.searchParams;
  const showVerifyMessage = resolved.verified === "pending";

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-neutral-700">
          Home
        </Link>
        <span className="mx-2">→</span>
        <Link href="/basket" className="hover:text-neutral-700">
          Basket
        </Link>
        <span className="mx-2">→</span>
        <span className="text-neutral-900">Checkout</span>
      </nav>

      <div className="flex min-h-[50vh] items-start justify-center">
        <CheckoutStartRedirect />
        <div className="grid w-full gap-8 md:grid-cols-2 md:gap-12">
          {showVerifyMessage && (
            <div
              className="col-span-full rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
              role="status"
            >
              Check your email for a verification link. After verifying, you can
              sign in.
            </div>
          )}

          <div className="flex flex-col gap-6 border-b border-neutral-200 pb-8 md:border-b-0 md:border-r md:border-neutral-200 md:pb-0 md:pr-10">
            <h2 className="text-lg font-bold text-neutral-800">
              Returning Customers
            </h2>
            <p className="text-sm text-neutral-600">
              Sign in to access your saved addresses and order history.
            </p>
            <p className="text-sm text-neutral-600">
              Don&apos;t have an account?{" "}
              <Link href="/checkout/register" className="font-medium text-teal-600 hover:text-teal-700">
                Sign up
              </Link>
            </p>
            <CheckoutStartSignInForm />
          </div>

          <div className="flex flex-col gap-6 md:pl-10">
            <h2 className="text-lg font-bold text-neutral-800">
              New Customer
            </h2>
            <p className="text-sm text-neutral-600">
              Continue without an account. You can still complete your purchase
              as a guest.
            </p>
            <Link
              href="/checkout"
              className="inline-flex w-fit justify-center rounded bg-teal-600 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-teal-500"
            >
              Continue without account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
