import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { baseUrl } from "lib/utils";
import { getServerSupabase } from "lib/supabase/server";
import type { WorkwearCartLine } from "components/cart/workwear-cart-context";
import { SHIPPING_PRICES } from "lib/checkout/constants";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const VAT_RATE = 0.2;

function getLineQuantity(line: WorkwearCartLine): number {
  return Object.values(line.sizeBreakdown).reduce((a, b) => a + b, 0);
}

type CheckoutBody = {
  lines: WorkwearCartLine[];
  userId?: string;
  customer: { firstName: string; lastName: string; email: string; phone: string; taxId?: string };
  address?: { line1: string; line2?: string; city: string; postcode: string; state?: string };
  deliveryMethod: "economy" | "standard";
  orderNotes?: string;
  companyName?: string;
  customerType?: string;
  usageRightsConfirmed?: boolean;
};

export async function POST(req: NextRequest): Promise<NextResponse> {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 500 }
    );
  }

  let body: CheckoutBody;
  try {
    const parsed = await req.json();
    body = parsed as CheckoutBody;
    if (!Array.isArray(body?.lines) || body.lines.length === 0) {
      return NextResponse.json(
        { error: "lines array is required and must not be empty" },
        { status: 400 }
      );
    }
    const { customer, address, deliveryMethod } = body;
    if (
      !customer?.firstName?.trim() ||
      !customer?.lastName?.trim() ||
      !customer?.email?.trim() ||
      !customer?.phone?.trim()
    ) {
      return NextResponse.json(
        { error: "customer (firstName, lastName, email, phone) is required" },
        { status: 400 }
      );
    }
    if (deliveryMethod !== "economy" && deliveryMethod !== "standard") {
      return NextResponse.json(
        { error: "deliveryMethod must be economy or standard" },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { lines, userId, customer, address, deliveryMethod, orderNotes, companyName, customerType, usageRightsConfirmed } = body;

  if (!baseUrl || !baseUrl.startsWith("http")) {
    return NextResponse.json(
      { error: "Invalid baseUrl configuration" },
      { status: 500 }
    );
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map(
    (line) => {
      const qty = getLineQuantity(line);
      const unitAmount = Math.round(line.unitPrice * 100); // pence
      let imageUrl: string | undefined;
      if (line.image) {
        const url = line.image.startsWith("http")
          ? line.image
          : `${baseUrl}${line.image.startsWith("/") ? "" : "/"}${line.image}`;
        imageUrl = url.startsWith("http") ? url : undefined;
      }
      return {
        price_data: {
          currency: (line.currency || "gbp").toLowerCase(),
          product_data: {
            name: line.productName,
            description: `${line.colorName} · ${Object.entries(line.sizeBreakdown)
              .filter(([, v]) => v > 0)
              .map(([s, v]) => `${s}×${v}`)
              .join(", ")}`,
            images: imageUrl ? [imageUrl] : undefined,
          },
          unit_amount: unitAmount,
        },
        quantity: qty,
      };
    }
  );

  // Add shipping as line item
  const shippingAmount = Math.round(SHIPPING_PRICES[deliveryMethod] * 100);
  lineItems.push({
    price_data: {
      currency: "gbp",
      product_data: {
        name: `Delivery (${deliveryMethod === "economy" ? "Economy" : "Standard"})`,
      },
      unit_amount: shippingAmount,
    },
    quantity: 1,
  });

  // Calculate totals (same logic as checkout order summary)
  const subtotalProductsPence = lines.reduce(
    (sum, line) => sum + Math.round(line.unitPrice * getLineQuantity(line) * 100),
    0
  );
  const deliveryPence = shippingAmount;
  const subtotalExVatPence = subtotalProductsPence + deliveryPence;
  const vatPence = Math.round(subtotalExVatPence * VAT_RATE);
  const totalPence = subtotalExVatPence + vatPence;

  // Add VAT as line item so Stripe charges the correct total
  lineItems.push({
    price_data: {
      currency: "gbp",
      product_data: {
        name: "VAT (20%)",
      },
      unit_amount: vatPence,
    },
    quantity: 1,
  });

  const lineIds = lines.map((l) => l.id);
  const customerName = `${customer.firstName.trim()} ${customer.lastName.trim()}`.trim();

  const supabase = getServerSupabase();
  const { data: orderNumber, error: orderNumErr } = await supabase.rpc("get_next_order_number");
  if (orderNumErr || orderNumber == null) {
    console.error("[create-session] get_next_order_number failed:", orderNumErr);
    return NextResponse.json(
      { error: "Failed to generate order number" },
      { status: 500 }
    );
  }

  const metadata: Record<string, string> = {
    orderNumber: String(orderNumber),
    lineIds: JSON.stringify(lineIds),
    subtotalProductsPence: String(subtotalProductsPence),
    deliveryPence: String(deliveryPence),
    vatPence: String(vatPence),
    totalPence: String(totalPence),
    userId: userId?.trim() || "",
    customerName,
    customerEmail: customer.email.trim(),
    customerTelephone: customer.phone.trim(),
    customerTaxId: customer.taxId?.trim() || "",
    orderNotes: orderNotes?.trim() || "",
    deliveryMethod,
    companyName: companyName?.trim() || "",
    customerType: customerType?.trim() || "",
    usageRightsConfirmed: String(usageRightsConfirmed === true),
  };

  if (address?.line1?.trim() && address?.city?.trim() && address?.postcode?.trim()) {
    const postcode = (() => {
      const s = address.postcode.trim().toUpperCase().replace(/\s+/g, "");
      if (!s || s.length < 4) return address.postcode.trim();
      const inward = s.slice(-3);
      if (/^\d[A-Z]{2}$/.test(inward)) {
        return `${s.slice(0, -3)} ${inward}`.trim();
      }
      return address.postcode.trim();
    })();
    metadata.shippingAddress = JSON.stringify({
      line1: address.line1.trim(),
      line2: address.line2?.trim() || "",
      city: address.city.trim(),
      postal_code: postcode,
      state: address.state?.trim() || undefined,
      country: "GB",
    });
  }

  let stripeCustomerId: string | null = null;
  if (userId?.trim()) {
    const supabase = getServerSupabase();
    const { data: existing } = await supabase
      .from("user_stripe_customers")
      .select("stripe_customer_id")
      .eq("user_id", userId.trim())
      .single();
    if (existing?.stripe_customer_id) {
      stripeCustomerId = existing.stripe_customer_id;
    } else {
      const stripeCustomer = await stripe.customers.create({
        email: customer.email.trim(),
        name: customerName,
      });
      stripeCustomerId = stripeCustomer.id;
      await supabase.from("user_stripe_customers").upsert(
        { user_id: userId.trim(), stripe_customer_id: stripeCustomerId },
        { onConflict: "user_id" }
      );
    }
  }

  try {
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      ui_mode: "custom",
      payment_method_types: ["card"],
      return_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      line_items: lineItems,
      metadata,
      wallet_options: {
        link: { display: "never" },
      },
    };
    if (stripeCustomerId) {
      sessionParams.customer = stripeCustomerId;
    } else {
      sessionParams.customer_email = customer.email.trim();
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    const { error: linesError } = await supabase.from("stripe_order_lines").insert(
      lines.map((line) => ({
        stripe_session_id: session.id,
        line_id: line.id,
        product_slug: line.productSlug,
        color_name: line.colorName ?? null,
        color_index: line.colorIndex ?? null,
        size_breakdown: line.sizeBreakdown ?? {},
        representative_sku: line.representativeSku ?? null,
      }))
    );

    if (linesError) {
      console.error("[create-session] stripe_order_lines insert failed:", linesError);
    }

    return NextResponse.json({
      clientSecret: session.client_secret,
      sessionId: session.id,
    });
  } catch (err) {
    console.error("[create-session]", err);
    const message =
      err instanceof Error ? err.message : "Failed to create checkout session";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
