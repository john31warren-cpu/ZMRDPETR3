import { createAuthClient } from "lib/supabase/auth-client";
import { getServerSupabase } from "lib/supabase/server";
import { getProductBySlug } from "content/products/get-product-by-slug";
import { getRepresentativeSku } from "content/products/get-representative-sku";
import { NextRequest, NextResponse } from "next/server";
import type { WorkwearCartLine } from "components/cart/workwear-cart-context";
import type { BuildState } from "lib/editor/build-state";

const PREVIEW_BUCKET = "design-previews";

function getDesignPublicUrl(storagePath: string): string {
  const base = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  if (!base) return "";
  const clean = base.replace(/\/$/, "");
  return `${clean}/storage/v1/object/public/${PREVIEW_BUCKET}/${storagePath}`;
}

type RepeatLine = {
  lineData: Omit<WorkwearCartLine, "id">;
  designs: { slot: number; buildState: BuildState }[];
};

/** GET /api/user/orders/[id]/repeat – fetch order data for repeat (add to basket) */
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

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const orderQuery = isUuid
    ? supabase
        .from("stripe_orders")
        .select("id, stripe_session_id, customer_email, user_id")
        .eq("id", id)
    : supabase
        .from("stripe_orders")
        .select("id, stripe_session_id, customer_email, user_id")
        .eq("stripe_session_id", id);

  const { data: order, error: orderError } = await orderQuery.single();

  if (orderError || !order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const orderEmail = (order.customer_email as string)?.trim().toLowerCase();
  const matchesEmail = email && orderEmail && orderEmail === email;
  const matchesUserId = order.user_id && order.user_id === user.id;
  if (!matchesEmail && !matchesUserId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const stripeSessionId = order.stripe_session_id as string;

  const { data: lines, error: linesErr } = await supabase
    .from("stripe_order_lines")
    .select("line_id, product_slug, color_name, color_index, size_breakdown, representative_sku")
    .eq("stripe_session_id", stripeSessionId);

  if (linesErr || !lines?.length) {
    return NextResponse.json(
      { error: "No order lines found" },
      { status: 404 }
    );
  }

  const lineIds = (lines as { line_id: string }[]).map((l) => l.line_id);
  const { data: designs, error: designsErr } = await supabase
    .from("editor_slot_designs")
    .select("line_id, slot, png_storage_path, build_state_json")
    .in("line_id", lineIds);

  if (designsErr) {
    console.error("[repeat] designs fetch error:", designsErr);
  }

  const designRows = (designs ?? []) as {
    line_id: string | null;
    slot: number;
    png_storage_path: string;
    build_state_json: unknown;
  }[];

  const designsByLineId = new Map<string, { slot: number; buildState: BuildState }[]>();
  for (const d of designRows) {
    if (!d.line_id) continue;
    const state = d.build_state_json as BuildState | null;
    if (!state?.step2 || !d.png_storage_path) continue;

    const previewUrl =
      (state.step4 as { previewPngUrl?: string } | undefined)?.previewPngUrl ??
      getDesignPublicUrl(d.png_storage_path);

    const buildState: BuildState = {
      ...state,
      step4: {
        ...(state.step4 as object),
        previewPngUrl,
      },
    };

    const arr = designsByLineId.get(d.line_id) ?? [];
    arr.push({ slot: d.slot, buildState });
    designsByLineId.set(d.line_id, arr);
  }

  const result: RepeatLine[] = [];

  for (const row of lines as {
    line_id: string;
    product_slug: string;
    color_name: string | null;
    color_index: number | null;
    size_breakdown: Record<string, number>;
    representative_sku: string | null;
  }[]) {
    const product = getProductBySlug(row.product_slug);
    if (!product) {
      console.warn("[repeat] product not found:", row.product_slug);
      continue;
    }

    const colorIndex = row.color_index ?? 0;
    const colorName =
      row.color_name ?? product.colors?.[colorIndex]?.name ?? "—";
    const sizeBreakdown = row.size_breakdown ?? {};
    const representativeSku =
      row.representative_sku ??
      getRepresentativeSku(product, colorIndex, sizeBreakdown, colorName);
    const image =
      product.colors?.[colorIndex]?.image ?? product.image;

    const lineData: Omit<WorkwearCartLine, "id"> = {
      productSlug: product.slug,
      productName: product.name,
      colorName,
      colorIndex,
      sizeBreakdown,
      unitPrice: product.price,
      currency: product.currency,
      representativeSku,
      image,
    };

    const lineDesigns = designsByLineId.get(row.line_id) ?? [];

    result.push({
      lineData,
      designs: lineDesigns,
    });
  }

  if (result.length === 0) {
    return NextResponse.json(
      { error: "No valid products to repeat" },
      { status: 404 }
    );
  }

  return NextResponse.json({ lines: result });
}
