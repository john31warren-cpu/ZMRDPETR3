import Footer from "components/layout/footer";
import { MyOrdersPageClient } from "components/profile/my-orders-page-client";

export default function MyOrdersPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 py-8">
        <MyOrdersPageClient />
      </div>
      <Footer />
    </>
  );
}
