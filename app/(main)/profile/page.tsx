import Footer from "components/layout/footer";
import { AccountDashboardClient } from "components/profile/account-dashboard-client";

export default function AccountPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <AccountDashboardClient />
      </div>
      <Footer />
    </>
  );
}
