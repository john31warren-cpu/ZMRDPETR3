import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getServerSupabase } from "lib/supabase/server";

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
      expand: ["line_items"],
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

    return NextResponse.json({
      id: session.id,
      payment_status: session.payment_status,
      customer_email: session.customer_email,
      amount_total: session.amount_total,
      currency: session.currency,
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
