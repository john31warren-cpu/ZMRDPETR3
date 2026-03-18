import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export type OrderLineItem = {
  id?: string;
  description: string | null;
  quantity: number;
  amount_total: number;
};

export type OrderSummary = {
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
  tracking_url: string | null;
};

export async function GET(req: NextRequest): Promise<NextResponse> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const authSupabase = createAuthClient(token);
  const {
    data: { user },
    error: userError,
  } = await authSupabase.auth.getUser(token);

  if (userError || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getServerSupabase();

  const email = user.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json(
      { error: "User email not available" },
      { status: 400 }
    );
  }

  const selectCols =
    "id, stripe_session_id, order_number, created_at, status, amount_total, currency, line_items, shipping_address, customer_email, c2o_order_id, tracking_url";

  const byEmailRes = await supabase
    .from("stripe_orders")
    .select(selectCols)
    .ilike("customer_email", email)
    .order("created_at", { ascending: false });

  let orders = byEmailRes.data ?? [];
  const error = byEmailRes.error;

  try {
    const byUserIdRes = await supabase
      .from("stripe_orders")
      .select(selectCols)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!byUserIdRes.error && byUserIdRes.data?.length) {
      const seen = new Set(orders.map((o) => o.id));
      for (const o of byUserIdRes.data) {
        if (!seen.has(o.id)) {
          seen.add(o.id);
          orders = [...orders, o];
        }
      }
      orders.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
  } catch {
    // user_id column may not exist yet; customer_email match is sufficient
  }

  if (error) {
    console.error("[user/orders] fetch error:", error);
    return NextResponse.json(
      { error: "Failed to load orders" },
      { status: 500 }
    );
  }

  const items: OrderSummary[] = (orders ?? []).map((o) => ({
    id: o.id,
    stripe_session_id: o.stripe_session_id,
    order_number: o.order_number ?? null,
    created_at: o.created_at,
    status: o.status,
    amount_total: o.amount_total,
    currency: o.currency,
    line_items: (o.line_items ?? []) as OrderLineItem[],
    shipping_address: o.shipping_address as Record<string, unknown> | null,
    customer_email: o.customer_email,
    c2o_order_id: o.c2o_order_id,
    tracking_url: o.tracking_url ?? null,
  }));

  return NextResponse.json({ orders: items });
}
