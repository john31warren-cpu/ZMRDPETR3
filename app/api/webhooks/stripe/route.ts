import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSupabase } from "lib/supabase/server";
import { submitOrderToC2O } from "lib/c2o/orders";
import { sendOrderConfirmation } from "lib/email/send-order-confirmation";
import { baseUrl } from "lib/utils";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest): Promise<NextResponse> {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[webhook] STRIPE_WEBHOOK_SECRET not set");
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 500 }
    );
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const body = await req.text();
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("[webhook] constructEvent failed:", msg);
    return NextResponse.json({ error: `Webhook Error: ${msg}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session & {
      customer_details?: { address?: Record<string, unknown>; email?: string; name?: string };
      shipping_details?: { address?: Record<string, unknown>; name?: string };
    };
    const metadata = session.metadata ?? {};
    const lineIdsJson = metadata.lineIds;
    let lineIds: string[] = [];
    if (lineIdsJson) {
      try {
        lineIds = JSON.parse(lineIdsJson as string) as string[];
      } catch {
        console.warn("[webhook] Invalid lineIds metadata");
      }
    }

    const listResult = await stripe.checkout.sessions.listLineItems(session.id);
    const lineItemsList = "data" in listResult ? listResult.data : [];
    const lineItems = lineItemsList.map((item) => ({
      id: item.id,
      description: item.description ?? null,
      quantity: item.quantity ?? 0,
      amount_total: item.amount_total ?? 0,
    }));

    const pi = session.payment_intent;
    const stripePaymentIntentId =
      typeof pi === "string" ? pi : (pi as { id?: string })?.id ?? null;

    // Address: metadata (our form) > shipping_details (Stripe Address Element) > customer_details
    let shippingAddress: Record<string, unknown> | null = null;
    const metadataShipping = metadata.shippingAddress;
    if (metadataShipping && typeof metadataShipping === "string") {
      try {
        const parsed = JSON.parse(metadataShipping) as Record<string, unknown>;
        if (parsed?.line1 || parsed?.postal_code) shippingAddress = parsed;
      } catch {
        // ignore
      }
    }
    if (!shippingAddress) {
      const sdAddr = session.shipping_details?.address as Record<string, unknown> | undefined;
      const cdAddr = session.customer_details?.address as Record<string, unknown> | undefined;
      shippingAddress = sdAddr ?? cdAddr ?? null;
    }
    const customerEmail =
      (metadata.customerEmail as string) ??
      session.customer_details?.email ??
      session.customer_email ??
      null;

    const orderNumberRaw = metadata.orderNumber;
    const orderNumber =
      typeof orderNumberRaw === "string" && /^\d+$/.test(orderNumberRaw)
        ? parseInt(orderNumberRaw, 10)
        : null;

    const supabase = getServerSupabase();
    const userId = (metadata.userId as string)?.trim() || null;
    const { error: insertError } = await supabase.from("stripe_orders").insert({
      stripe_session_id: session.id,
      stripe_payment_intent_id: stripePaymentIntentId,
      order_number: orderNumber,
      line_items: lineItems,
      shipping_address: shippingAddress,
      customer_email: customerEmail,
      user_id: userId,
      customer_name: (metadata.customerName as string) ?? null,
      customer_telephone: (metadata.customerTelephone as string) ?? null,
      customer_tax_id: (metadata.customerTaxId as string)?.trim() || null,
      order_notes: (metadata.orderNotes as string) || null,
      delivery_method: (metadata.deliveryMethod as string) ?? null,
      company_name: (metadata.companyName as string) || null,
      customer_type: (metadata.customerType as string) || null,
      usage_rights_confirmed:
        (metadata.usageRightsConfirmed as string) === "true",
      amount_total: session.amount_total ?? 0,
      currency: session.currency ?? "gbp",
      line_ids: lineIds,
      status: "completed",
    });

    if (insertError) {
      console.error("[webhook] insert stripe_orders failed:", insertError);
      return NextResponse.json(
        { error: "Failed to save order" },
        { status: 500 }
      );
    }

    let c2oOrderId: string | null = null;
    if (process.env.C2O_ENABLED === "true") {
      const result = await submitOrderToC2O(session.id);
      if (result.success) {
        c2oOrderId = result.c2oOrderId ?? null;
        await supabase
          .from("stripe_orders")
          .update({
            c2o_order_id: c2oOrderId,
            c2o_status: "submitted",
            c2o_error: null,
          })
          .eq("stripe_session_id", session.id);
      } else {
        console.error("[webhook] C2O submission failed:", result.error);
        await supabase
          .from("stripe_orders")
          .update({
            c2o_status: "error",
            c2o_error: result.error ?? null,
          })
          .eq("stripe_session_id", session.id);
      }
    }

    if (customerEmail) {
      const trackUrl = `${baseUrl}/track?orderId=${encodeURIComponent(session.id)}&email=${encodeURIComponent(customerEmail)}`;
      const displayOrderNumber = orderNumber != null ? `#${orderNumber}` : session.id;
      const emailResult = await sendOrderConfirmation({
        to: customerEmail,
        orderNumber: displayOrderNumber,
        c2oOrderId,
        lineItems,
        shippingAddress,
        amountTotal: session.amount_total ?? 0,
        currency: session.currency ?? "gbp",
        trackUrl,
      });
      if (!emailResult.success) {
        console.error("[webhook] Order confirmation email failed:", emailResult.error);
      }
    }
  }

  return NextResponse.json({ received: true });
}
