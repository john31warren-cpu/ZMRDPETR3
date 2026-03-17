import { CartOpenProvider } from "components/cart/cart-open-context";
import { CartProvider } from "components/cart/cart-context";
import { WorkwearCartProvider } from "components/cart/workwear-cart-context";
import { CheckoutProvider } from "components/checkout/checkout-context";
import { WelcomeToast } from "components/welcome-toast";
import { GeistSans } from "geist/font/sans";
import { getCart, isShopifyConfigured } from "lib/shopify";
import { baseUrl } from "lib/utils";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import "./globals.css";

const { SITE_NAME } = process.env;

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME!,
    template: `%s | ${SITE_NAME}`,
  },
  robots: {
    follow: true,
    index: true,
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Don't call getCart() when Shopify is not configured to avoid Cache error from "use cache: private".
  const cart = isShopifyConfigured()
    ? Promise.resolve().then(() => getCart()).catch(() => undefined)
    : Promise.resolve(undefined);

  return (
    <html lang="en" className={GeistSans.variable}>
      <body
        className="bg-neutral-50 text-black selection:bg-amber-200"
        suppressHydrationWarning
      >
        <CartProvider cartPromise={cart}>
          <WorkwearCartProvider>
            <CheckoutProvider>
              <CartOpenProvider>
              {children}
              <Toaster closeButton />
              <WelcomeToast />
            </CartOpenProvider>
            </CheckoutProvider>
          </WorkwearCartProvider>
        </CartProvider>
      </body>
    </html>
  );
}
