import Footer from "components/layout/footer";
import { TrackOrderClient } from "components/track/track-order-client";
import { Suspense } from "react";

export const metadata = {
  title: "Track Order",
  description: "Track your order status and delivery.",
};

function TrackFormFallback() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="mb-6 text-4xl font-bold">Track your order</h1>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
    </div>
  );
}

export default function TrackPage() {
  return (
    <>
      <Suspense fallback={<TrackFormFallback />}>
        <TrackOrderClient />
      </Suspense>
      <Footer />
    </>
  );
}
