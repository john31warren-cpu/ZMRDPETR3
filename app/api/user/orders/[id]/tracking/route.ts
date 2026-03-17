import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { fetchOrderStatus } from "lib/c2o/order-status";
import { NextRequest, NextResponse } from "next/server";

/** GET /api/user/orders/[id]/tracking – fetch tracking for order (id = stripe_orders.id UUID or stripe_session_id) */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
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

  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: "Order ID required" }, { status: 400 });
  }

  const supabase = getServerSupabase();
  const email = user.email?.trim().toLowerCase();

  // Resolve order: id can be UUID (stripe_orders.id) or stripe_session_id
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const orderQuery = isUuid
    ? supabase.from("stripe_orders").select("id, customer_email, user_id, c2o_order_id, tracking_url").eq("id", id)
    : supabase
        .from("stripe_orders")
        .select("id, customer_email, user_id, c2o_order_id, tracking_url")
        .eq("stripe_session_id", id);

  const { data: order, error: orderError } = await orderQuery.single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  // Verify ownership
  const orderEmail = (order.customer_email as string)?.trim().toLowerCase();
  const matchesEmail = email && orderEmail && orderEmail === email;
  const matchesUserId = order.user_id && order.user_id === user.id;
  if (!matchesEmail && !matchesUserId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let trackingUrl: string | null = (order.tracking_url as string) ?? null;
  let orderStatus: string | null = null;
  let shippedBy: string | null = null;
  let progressImages: string[] = [];

  const c2oOrderId = order.c2o_order_id as string | null;

  // C2O recommends: for Dispatched orders with cached tracking_url, don't call again
  const skipC2OCall = trackingUrl && c2oOrderId;

  if (c2oOrderId && !skipC2OCall) {
    try {
      const status = await fetchOrderStatus({
        c2oOrderId,
        yourOrderId: isUuid ? undefined : id,
      });

      orderStatus = status.order_status;
      shippedBy = status.shipped_by;
      progressImages = status.progress_images ?? [];

      if (status.order_status === "Dispatched" && status.tracking_link) {
        trackingUrl = status.tracking_link;
        // Cache tracking_url in stripe_orders (C2O recommends not calling again for Dispatched)
        await supabase
          .from("stripe_orders")
          .update({ tracking_url: status.tracking_link })
          .eq("id", order.id);
      }
    } catch (err) {
      console.error("[tracking] C2O fetchOrderStatus error:", err);
      // Return cached tracking_url if we have it, else 503
      if (!trackingUrl) {
        return NextResponse.json(
          { error: "Failed to fetch tracking status" },
          { status: 503 }
        );
      }
    }
  }

  return NextResponse.json({
    tracking_url: trackingUrl,
    order_status: orderStatus,
    shipped_by: shippedBy,
    progress_images: progressImages,
  });
}
