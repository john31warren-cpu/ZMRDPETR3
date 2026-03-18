import { ReactNode } from "react";

export const metadata = {
  title: "Order confirmed",
  description: "Your order has been successfully placed.",
};

export default function CheckoutSuccessLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
