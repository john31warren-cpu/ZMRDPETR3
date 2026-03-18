import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSupabase } from "lib/supabase/server";
import { SHIPPING_PRICES } from "lib/checkout/constants";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function GET(req: NextRequest): Promise<NextResponse> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session_id");
  if (!sessionId) {
    return NextResponse.json(
      { error: "session_id is required" },
      { status: 400 }
    );
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price", "line_items.data.price.product"],
    });

    let c2oStatus: string | null = null;
    let c2oError: string | null = null;

    const supabase = getServerSupabase();
    const { data: order } = await supabase
      .from("stripe_orders")
      .select("c2o_status, c2o_error")
      .eq("stripe_session_id", sessionId)
      .single();

    if (order) {
      c2oStatus = order.c2o_status ?? null;
      c2oError = order.c2o_error ?? null;
    }

    const metadata = session.metadata ?? {};
    const orderNumberRaw = metadata.orderNumber;
    const orderNumber =
      typeof orderNumberRaw === "string" && /^\d+$/.test(orderNumberRaw)
        ? orderNumberRaw
        : null;

    const customerName = (metadata.customerName as string) ?? null;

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
    type SessionWithDetails = Stripe.Checkout.Session & {
      shipping_details?: { address?: Record<string, unknown> };
      customer_details?: { address?: Record<string, unknown> };
      total_details?: { amount_shipping?: number; amount_tax?: number };
    };
    const sess = session as unknown as SessionWithDetails;

    if (!shippingAddress) {
      const sdAddr = sess.shipping_details?.address;
      const cdAddr = sess.customer_details?.address;
      shippingAddress = sdAddr ?? cdAddr ?? null;
    }

    const billingAddress = sess.customer_details?.address ?? null;

    const lineItemsList = session.line_items?.data ?? [];
    const productLines = lineItemsList.filter((item) => {
      const desc = item.description ?? "";
      const name = (item as { price?: { product_data?: { name?: string } } }).price?.product_data?.name ?? "";
      const text = `${desc} ${name}`.toLowerCase();
      return !/delivery|economy|standard|vat/i.test(text);
    });
    const deliveryLine = lineItemsList.find((item) => {
      const desc = item.description ?? "";
      const name = (item as { price?: { product_data?: { name?: string } } }).price?.product_data?.name ?? "";
      const text = `${desc} ${name}`.toLowerCase();
      return /delivery|economy|standard/i.test(text);
    });

    const lineItems = productLines.map((item) => {
      const price = item.price as {
        product_data?: { name?: string; description?: string; images?: string[] };
        product?: { name?: string; description?: string; images?: string[] };
      } | undefined;
      const productData = price?.product_data ?? (typeof price?.product === "object" ? price.product : undefined);
      const productName = productData?.name ?? item.description ?? null;
      const productDescription = productData?.description ?? item.description ?? null;
      const imageUrl = productData?.images?.[0] ?? null;
      return {
        product_name: productName,
        description: productDescription,
        image: imageUrl,
        quantity: item.quantity ?? 0,
        amount_total: item.amount_total ?? 0,
      };
    });

    // Prefer metadata (same calculation as checkout) for consistent display
    const subtotalProductsPence =
      typeof metadata.subtotalProductsPence === "string" && /^\d+$/.test(metadata.subtotalProductsPence)
        ? parseInt(metadata.subtotalProductsPence, 10)
        : null;
    const deliveryPence =
      typeof metadata.deliveryPence === "string" && /^\d+$/.test(metadata.deliveryPence)
        ? parseInt(metadata.deliveryPence, 10)
        : null;
    const vatPence =
      typeof metadata.vatPence === "string" && /^\d+$/.test(metadata.vatPence)
        ? parseInt(metadata.vatPence, 10)
        : null;

    // Fallback for orders without metadata (e.g. created before we added it)
    const deliveryFromLine =
      sess.total_details?.amount_shipping ?? deliveryLine?.amount_total ?? null;
    const deliveryMethod = (metadata.deliveryMethod as string) ?? "standard";
    const deliveryFromConstants = Math.round(
      (SHIPPING_PRICES[deliveryMethod as keyof typeof SHIPPING_PRICES] ?? 5.79) * 100
    );
    const deliveryFallback = deliveryFromLine ?? deliveryFromConstants;

    const vatLine = lineItemsList.find((item) => {
      const name = (item as { price?: { product_data?: { name?: string } } }).price?.product_data?.name ?? "";
      return /vat/i.test(name.toLowerCase());
    });
    const amountTaxFromLine =
      sess.total_details?.amount_tax ?? vatLine?.amount_total ?? null;
    const amountTotal = session.amount_total ?? 0;
    const amountTaxFallback =
      amountTaxFromLine ??
      (amountTotal > 0
        ? Math.round(amountTotal * 0.2)
        : null);

    const amountSubtotalFallback =
      session.amount_subtotal != null && deliveryFallback != null && amountTaxFallback != null
        ? session.amount_subtotal - deliveryFallback - amountTaxFallback
        : session.amount_subtotal != null && deliveryFallback != null
          ? session.amount_subtotal - deliveryFallback
          : session.amount_subtotal;

    return NextResponse.json({
      id: session.id,
      order_number: orderNumber,
      payment_status: session.payment_status,
      customer_email: session.customer_email,
      customer_name: customerName,
      shipping_address: shippingAddress,
      billing_address: billingAddress,
      line_items: lineItems,
      amount_subtotal: subtotalProductsPence ?? amountSubtotalFallback,
      amount_shipping: deliveryPence ?? deliveryFallback,
      amount_tax: vatPence ?? amountTaxFallback,
      amount_total: session.amount_total,
      currency: session.currency,
      delivery_method: (metadata.deliveryMethod as string) ?? null,
      c2o_status: c2oStatus,
      c2o_error: c2oError,
    });
  } catch (err) {
    console.error("[session]", err);
    return NextResponse.json(
      { error: "Failed to retrieve session" },
      { status: 500 }
    );
  }
}
