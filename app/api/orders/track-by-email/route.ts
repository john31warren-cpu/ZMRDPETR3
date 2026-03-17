import { getServerSupabase } from "lib/supabase/server";
import { fetchOrderStatus } from "lib/c2o/order-status";
import { NextRequest, NextResponse } from "next/server";

/** GET /api/orders/track-by-email?orderId=xxx&email=xxx – guest tracking (no auth) */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const orderId = req.nextUrl.searchParams.get("orderId")?.trim();
  const email = req.nextUrl.searchParams.get("email")?.trim();

  if (!orderId || !email) {
    return NextResponse.json(
      { error: "orderId and email are required" },
      { status: 400 }
    );
  }

  const supabase = getServerSupabase();

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId);
  const orderQuery = isUuid
    ? supabase
        .from("stripe_orders")
        .select("id, customer_email, c2o_order_id, tracking_url")
        .eq("id", orderId)
    : supabase
        .from("stripe_orders")
        .select("id, customer_email, c2o_order_id, tracking_url")
        .eq("stripe_session_id", orderId);

  const { data: order, error: orderError } = await orderQuery.single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const orderEmail = (order.customer_email as string)?.trim().toLowerCase();
  const inputEmail = email.toLowerCase();
  if (!orderEmail || orderEmail !== inputEmail) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  let trackingUrl: string | null = (order.tracking_url as string) ?? null;
  let orderStatus: string | null = null;
  let shippedBy: string | null = null;
  let progressImages: string[] = [];

  const c2oOrderId = order.c2o_order_id as string | null;
  const skipC2OCall = trackingUrl && c2oOrderId;

  if (c2oOrderId && !skipC2OCall) {
    try {
      const status = await fetchOrderStatus({
        c2oOrderId,
        yourOrderId: isUuid ? undefined : orderId,
      });

      orderStatus = status.order_status;
      shippedBy = status.shipped_by;
      progressImages = status.progress_images ?? [];

      if (status.order_status === "Dispatched" && status.tracking_link) {
        trackingUrl = status.tracking_link;
        await supabase
          .from("stripe_orders")
          .update({ tracking_url: status.tracking_link })
          .eq("id", order.id);
      }
    } catch (err) {
      console.error("[track-by-email] C2O fetchOrderStatus error:", err);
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
