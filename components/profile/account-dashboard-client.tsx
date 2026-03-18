"use client";

import Link from "next/link";
import { createClient } from "lib/supabase/client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type OrderLineItem = {
  id?: string;
  description: string | null;
  quantity: number;
  amount_total: number;
};

type OrderSummary = {
  id: string;
  stripe_session_id: string;
  order_number: number | null;
  created_at: string;
  status: string;
  amount_total: number;
  currency: string;
  line_items: OrderLineItem[];
  shipping_address: Record<string, unknown> | null;
  customer_email: string | null;
  c2o_order_id: string | null;
  tracking_url?: string | null;
};

type NotificationItem = {
  subject: string;
  sentTo: string;
  dateSent: string;
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function formatAmount(cents: number, currency: string): string {
  const symbol = currency.toUpperCase() === "GBP" ? "£" : currency.toUpperCase() + " ";
  return `${symbol}${(cents / 100).toFixed(2)}`;
}

function mapOrderStatus(status: string): string {
  if (status === "completed") return "Dispatched";
  if (status === "error") return "Error";
  return "Processing Order";
}

function getDateDispatched(order: OrderSummary): string {
  if (order.status === "completed" && order.tracking_url) return formatDate(order.created_at);
  return "Awaiting Dispatch";
}

export function AccountDashboardClient() {
  const router = useRouter();
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/editor/start");
        return;
      }
      setAccessToken(session.access_token);
    });
  }, [router]);

  const fetchOrders = useCallback(() => {
    if (!accessToken) return;
    fetch("/api/user/orders", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data.orders ?? []);
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load orders");
      })
      .finally(() => setLoading(false));
  }, [accessToken]);

  useEffect(() => {
    if (!accessToken) return;
    fetchOrders();
  }, [accessToken, fetchOrders]);

  if (!accessToken && !error) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-200 border-t-teal-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        {error}
      </div>
    );
  }

  // Build notification items from orders
  const notifications: NotificationItem[] = [];
  for (const order of orders) {
    const email = order.customer_email ?? "";
    notifications.push({
      subject: "Order Confirmation",
      sentTo: email,
      dateSent: formatDate(order.created_at),
    });
    if (order.c2o_order_id && order.order_number) {
      notifications.push({
        subject: `Order Acceptance Email (#${order.order_number})`,
        sentTo: email,
        dateSent: formatDate(order.created_at),
      });
    }
  }
  notifications.sort((a, b) => {
    const da = a.dateSent.split("/").reverse().join("");
    const db = b.dateSent.split("/").reverse().join("");
    return db.localeCompare(da);
  });

  return (
    <div className="space-y-10">
      {/* Account Options */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-neutral-900">
          Account Options
        </h2>
        <div className="rounded border border-neutral-200 bg-white">
          <ul className="divide-y divide-neutral-100">
            <li>
              <Link
                href="/profile/settings"
                className="block px-4 py-3 text-blue-600 hover:bg-neutral-50 hover:text-blue-700"
              >
                View or change my account information
              </Link>
            </li>
            <li>
              <Link
                href="/profile/change-password"
                className="block px-4 py-3 text-blue-600 hover:bg-neutral-50 hover:text-blue-700"
              >
                Change my account password
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Notification Centre */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-neutral-900">
          Notification Centre
        </h2>
        <div className="overflow-x-auto rounded border border-neutral-200">
          <table className="w-full min-w-[400px] border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Email Subject
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Sent To
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Date Sent
                </th>
              </tr>
            </thead>
            <tbody>
              {notifications.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-center text-neutral-500">
                    No notifications yet.
                  </td>
                </tr>
              ) : (
                notifications.map((n, i) => (
                  <tr key={i} className="border-b border-neutral-100 last:border-b-0">
                    <td className="px-4 py-3">
                      <span className="text-blue-600">{n.subject}</span>
                    </td>
                    <td className="px-4 py-3 text-neutral-700">{n.sentTo}</td>
                    <td className="px-4 py-3 text-neutral-700">{n.dateSent}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Your Order History */}
      <section>
        <h2 className="mb-3 text-lg font-bold text-neutral-900">
          Your Order History
        </h2>
        <div className="overflow-x-auto rounded border border-neutral-200">
          <table className="w-full min-w-[600px] border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-100">
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Order ID
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Order Status
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Date Purchased
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Date Dispatched
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Order Total
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Repeat Order
                </th>
                <th className="border-b border-neutral-200 px-4 py-3 text-left font-bold text-neutral-900">
                  Print Invoice
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-neutral-500">
                    You have no orders yet. Orders placed with your account email will appear here.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="border-b border-neutral-100 last:border-b-0">
                    <td className="px-4 py-3">
                      <Link
                        href={`/profile/orders/${order.id}/tracking`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        {order.order_number ?? order.id.slice(0, 8)}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-blue-600">{mapOrderStatus(order.status)}</span>
                    </td>
                    <td className="px-4 py-3 text-neutral-700">{formatDate(order.created_at)}</td>
                    <td className="px-4 py-3 text-neutral-700">{getDateDispatched(order)}</td>
                    <td className="px-4 py-3 text-neutral-700">
                      {formatAmount(order.amount_total, order.currency)}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/profile/orders/${order.id}/repeat`}
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Repeat Order
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/profile/orders/${order.id}/invoice`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        Print Invoice
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
