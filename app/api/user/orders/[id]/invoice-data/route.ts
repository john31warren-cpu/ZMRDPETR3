import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { SHIPPING_PRICES } from "lib/checkout/constants";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

/** GET /api/user/orders/[id]/invoice-data – full invoice data for print (auth required) */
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

  const { data: order, error: orderError } = await supabase
    .from("stripe_orders")
    .select("id, stripe_session_id, customer_email, user_id, created_at, status")
    .eq("id", id)
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const orderEmail = (order.customer_email as string)?.trim().toLowerCase();
  const matchesEmail = email && orderEmail && orderEmail === email;
  const matchesUserId = order.user_id && order.user_id === user.id;
  if (!matchesEmail && !matchesUserId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const sessionId = order.stripe_session_id as string;
  if (!sessionId) {
    return NextResponse.json({ error: "Session not found" }, { status: 404 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price", "line_items.data.price.product"],
    });

    const metadata = session.metadata ?? {};
    const orderNumberRaw = metadata.orderNumber;
    const orderNumber =
      typeof orderNumberRaw === "string" && /^\d+$/.test(orderNumberRaw)
        ? orderNumberRaw
        : null;


    let shippingAddress: Record<string, unknown> | null = null;
    const metadataShipping = metadata.shippingAddress;
    const companyName = (metadata.companyName as string)?.trim() || null;
    const customerName = (metadata.customerName as string) ?? null;
    if (metadataShipping && typeof metadataShipping === "string") {
      try {
        const parsed = JSON.parse(metadataShipping) as Record<string, unknown>;
        if (parsed?.line1 || parsed?.postal_code) {
          shippingAddress = { ...parsed };
          if (companyName) shippingAddress.company_name = companyName;
          if (customerName) shippingAddress.name = customerName;
        }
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
      shippingAddress = { ...(sdAddr ?? cdAddr ?? {}) };
      if (companyName) shippingAddress.company_name = companyName;
      if (customerName) shippingAddress.name = customerName;
    }

    const billingAddress = sess.customer_details?.address ?? null;

    const lineItemsList = session.line_items?.data ?? [];
    const productLines = lineItemsList.filter((item) => {
      const desc = item.description ?? "";
      const name =
        (item as { price?: { product_data?: { name?: string } } }).price
          ?.product_data?.name ?? "";
      const text = `${desc} ${name}`.toLowerCase();
      return !/delivery|economy|standard|vat/i.test(text);
    });
    const deliveryLine = lineItemsList.find((item) => {
      const desc = item.description ?? "";
      const name =
        (item as { price?: { product_data?: { name?: string } } }).price
          ?.product_data?.name ?? "";
      const text = `${desc} ${name}`.toLowerCase();
      return /delivery|economy|standard/i.test(text);
    });

    const lineItems = productLines.map((item) => {
      const price = item.price as
        | {
            product_data?: {
              name?: string;
              description?: string;
              images?: string[];
            };
            product?: {
              name?: string;
              description?: string;
              images?: string[];
            };
          }
        | undefined;
      const productData =
        price?.product_data ??
        (typeof price?.product === "object" ? price.product : undefined);
      const productName =
        productData?.name ?? item.description ?? null;
      const productDescription =
        productData?.description ?? item.description ?? null;
      const imageUrl = productData?.images?.[0] ?? null;
      return {
        product_name: productName,
        description: productDescription,
        image: imageUrl,
        quantity: item.quantity ?? 0,
        amount_total: item.amount_total ?? 0,
      };
    });

    const subtotalProductsPence =
      typeof metadata.subtotalProductsPence === "string" &&
      /^\d+$/.test(metadata.subtotalProductsPence)
        ? parseInt(metadata.subtotalProductsPence, 10)
        : null;
    const deliveryPence =
      typeof metadata.deliveryPence === "string" &&
      /^\d+$/.test(metadata.deliveryPence)
        ? parseInt(metadata.deliveryPence, 10)
        : null;
    const vatPence =
      typeof metadata.vatPence === "string" &&
      /^\d+$/.test(metadata.vatPence)
        ? parseInt(metadata.vatPence, 10)
        : null;

    const deliveryFromLine =
      sess.total_details?.amount_shipping ?? deliveryLine?.amount_total ?? null;
    const deliveryMethod = (metadata.deliveryMethod as string) ?? "standard";
    const deliveryFromConstants = Math.round(
      (SHIPPING_PRICES[deliveryMethod as keyof typeof SHIPPING_PRICES] ??
        5.79) * 100
    );
    const deliveryFallback = deliveryFromLine ?? deliveryFromConstants;

    const vatLine = lineItemsList.find((item) => {
      const name =
        (item as { price?: { product_data?: { name?: string } } }).price
          ?.product_data?.name ?? "";
      return /vat/i.test(name.toLowerCase());
    });
    const amountTaxFromLine =
      sess.total_details?.amount_tax ?? vatLine?.amount_total ?? null;
    const amountTotal = session.amount_total ?? 0;
    const amountTaxFallback =
      amountTaxFromLine ??
      (amountTotal > 0 ? Math.round(amountTotal * 0.2) : null);

    const amountSubtotalFallback =
      session.amount_subtotal != null &&
      deliveryFallback != null &&
      amountTaxFallback != null
        ? session.amount_subtotal - deliveryFallback - amountTaxFallback
        : session.amount_subtotal != null && deliveryFallback != null
          ? session.amount_subtotal - deliveryFallback
          : session.amount_subtotal;

    const customerTaxId = (metadata.customerTaxId as string)?.trim() || null;

    return NextResponse.json({
      id: order.id,
      order_number: orderNumber,
      created_at: order.created_at,
      status: order.status ?? "completed",
      customer_email: session.customer_email,
      customer_name: customerName,
      company_name: companyName,
      customer_tax_id: customerTaxId,
      shipping_address: shippingAddress,
      billing_address: billingAddress,
      line_items: lineItems,
      amount_subtotal: subtotalProductsPence ?? amountSubtotalFallback,
      amount_shipping: deliveryPence ?? deliveryFallback,
      amount_tax: vatPence ?? amountTaxFallback,
      amount_total: session.amount_total,
      currency: session.currency,
      delivery_method: (metadata.deliveryMethod as string) ?? null,
    });
  } catch (err) {
    console.error("[invoice-data]", err);
    return NextResponse.json(
      { error: "Failed to retrieve invoice data" },
      { status: 500 }
    );
  }
}
