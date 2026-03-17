import Link from "next/link";
import { EditorStartRedirect } from "components/editor/editor-start-redirect";
import { EditorStartSignInForm } from "components/editor/editor-start-sign-in-form";
import Footer from "components/layout/footer";
import { Navbar } from "components/layout/navbar";

type SearchParams = Record<string, string | string[] | undefined>;

function buildEditorHref(searchParams: SearchParams): string {
  const params = new URLSearchParams();
  const keys = ["lineId", "sku", "productSlug", "color", "type"] as const;
  for (const key of keys) {
    const value = searchParams[key];
    if (typeof value === "string" && value.trim().length > 0) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  return query ? `/editor/customisations?${query}` : "/editor/customisations";
}

type StartPageProps = {
  searchParams: Promise<SearchParams> | SearchParams;
};

export default async function EditorStartPage(props: StartPageProps) {
  const resolved = await props.searchParams;
  const editorHref = buildEditorHref(resolved);
  const showVerifyMessage = resolved.verified === "pending";

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-neutral-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-neutral-700">
              Home
            </Link>
            <span className="mx-2">→</span>
            <span className="text-neutral-900">Quick Sign In</span>
          </nav>

          <div className="flex min-h-[60vh] items-start justify-center">
            <EditorStartRedirect editorHref={editorHref} />
            <div className="grid w-full gap-8 md:grid-cols-2 md:gap-12">
              {showVerifyMessage && (
                <div
                  className="col-span-full rounded border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
                  role="status"
                >
                  Check your email for a verification link. After verifying, you can sign in.
                </div>
              )}

              {/* Returning Customers */}
              <div className="flex flex-col gap-6 border-b border-neutral-200 pb-8 md:border-b-0 md:border-r md:border-neutral-200 md:pb-0 md:pr-10">
                <h2 className="text-lg font-bold text-neutral-800">
                  Returning Customers
                </h2>
                <p className="text-sm text-neutral-600">
                  Sign in to access your previously saved designs.
                </p>
                <EditorStartSignInForm editorHref={editorHref} />
              </div>

              {/* First Time Visitors */}
              <div className="flex flex-col gap-6 md:pl-10">
                <h2 className="text-lg font-bold text-neutral-800">
                  First Time Visitors
                </h2>
                <p className="text-sm text-neutral-600">
                  No need to register, click below to customise your items now.
                </p>
                <Link
                  href={editorHref}
                  className="inline-flex w-fit justify-center rounded bg-teal-600 px-6 py-2.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm transition-colors hover:bg-teal-500"
                >
                  Continue to Customisation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

