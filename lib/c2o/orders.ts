/**
 * C2O order submission – sends paid orders to Clothes2Order for production.
 * Called from Stripe webhook after successful payment.
 *
 * API spec: docs.clothes2order.com, WPClothes2Order plugin reference.
 * Endpoint: POST to configurable base (default stores.clothes2order.com/api/order).
 * Auth: api_key in JSON body.
 */

import { getServerSupabase } from "lib/supabase/server";
import { getProductBySlug } from "content/products/get-product-by-slug";
import { getSkuForSizeAndColor } from "content/products/get-representative-sku";
import type { BuildState } from "lib/editor/build-state";

const PREVIEW_BUCKET = "design-previews";
const ORDER_DESIGNS_BUCKET = "order-designs";

type StripeOrderLine = {
  line_id: string;
  product_slug: string;
  color_name: string | null;
  color_index: number | null;
  size_breakdown: Record<string, number>;
  representative_sku: string | null;
};

type EditorSlotDesign = {
  line_id: string | null;
  slot: number;
  png_storage_path: string;
  build_state_json: unknown;
};

/** Stripe checkout address (customer_details / shipping_details). */
type StripeAddress = {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
};

/** C2O API payload per docs.clothes2order.com / WPClothes2Order. */
type C2OProduct = {
  sku: string;
  quantity: string;
  logos?: {
    logo: Array<{
      unique_id: string;
      file: string;
      position: string;
      width: string;
      type: "print" | "print_1colour" | "embroidery";
    }>;
  };
};

type C2OOrderPayload = {
  api_key: string;
  order: {
    order_id: string;
    order_notes?: string;
    delivery_method: string;
  };
  customer: {
    name: string;
    email: string;
    telephone?: string;
    taxId?: string;
  };
  address: {
    delivery_name: string;
    company_name?: string;
    address_line_1: string;
    address_line_2?: string;
    city: string;
    postcode: string;
    country: string;
    county?: string;
  };
  products: {
    product: C2OProduct[];
  };
};

function getDesignPublicUrl(bucket: string, storagePath: string): string {
  const base = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  if (!base) return "";
  const clean = base.replace(/\/$/, "");
  return `${clean}/storage/v1/object/public/${bucket}/${storagePath}`;
}

async function ensureOrderDesignsBucketExists(
  supabase: ReturnType<typeof getServerSupabase>
): Promise<boolean> {
  const { error } = await supabase.storage.getBucket(ORDER_DESIGNS_BUCKET);
  if (!error) return true;
  if (error.message?.includes("not found") || error.message?.includes("Bucket not found")) {
    const { error: createErr } = await supabase.storage.createBucket(ORDER_DESIGNS_BUCKET, {
      public: true,
    });
    return !createErr;
  }
  return false;
}

async function copyDesignsToOrderStorage(
  supabase: ReturnType<typeof getServerSupabase>,
  stripeSessionId: string,
  designRows: EditorSlotDesign[]
): Promise<Map<string, string>> {
  const urlMap = new Map<string, string>();
  const ok = await ensureOrderDesignsBucketExists(supabase);
  if (!ok) {
    console.warn("[C2O] order-designs bucket not available, using design-previews URLs");
    return urlMap;
  }

  for (const d of designRows) {
    const lineId = d.line_id;
    if (!lineId || !d.png_storage_path) continue;

    const destPath = `${stripeSessionId}/${lineId}-slot${d.slot}.png`;
    const { error } = await supabase.storage
      .from(PREVIEW_BUCKET)
      .copy(d.png_storage_path, destPath, { destinationBucket: ORDER_DESIGNS_BUCKET });

    if (!error) {
      urlMap.set(`${lineId}-slot${d.slot}`, getDesignPublicUrl(ORDER_DESIGNS_BUCKET, destPath));
    } else {
      console.warn(`[C2O] Copy design failed for ${lineId} slot${d.slot}:`, error.message);
    }
  }
  return urlMap;
}

/** Map our delivery method to C2O: economy→standard, standard→4day */
function mapDeliveryMethodToC2O(deliveryMethod: string | null): string {
  if (deliveryMethod === "economy") return "standard";
  if (deliveryMethod === "standard") return "4day";
  return "standard";
}

/**
 * Normalize UK postcode for C2O API.
 * UK format: outward (2–4 chars) + space + inward (3 chars: digit + 2 letters).
 * e.g. SW1A1AA → SW1A 1AA, M11AE → M1 1AE
 */
function normalizeUKPostcode(postcode: string): string {
  const s = postcode.trim().toUpperCase().replace(/\s+/g, "");
  if (!s) return postcode.trim();
  // Inward code is always last 3 chars (1 digit + 2 letters)
  if (s.length >= 4) {
    const inward = s.slice(-3);
    const outward = s.slice(0, -3);
    if (/^\d[A-Z]{2}$/.test(inward)) {
      return `${outward} ${inward}`.trim();
    }
  }
  return postcode.trim();
}

/** C2O expects full country names (e.g. "United Kingdom"). Map ISO codes and display names to full names. */
const ISO_TO_COUNTRY_NAME: Record<string, string> = {
  GB: "United Kingdom",
  UK: "United Kingdom",
  ENGLAND: "United Kingdom",
  US: "United States",
  USA: "United States",
  IE: "Ireland",
  AU: "Australia",
  CA: "Canada",
  DE: "Germany",
  FR: "France",
  NL: "Netherlands",
  BE: "Belgium",
  ES: "Spain",
  IT: "Italy",
  PT: "Portugal",
  AT: "Austria",
  NZ: "New Zealand",
};

function mapCountryToC2O(isoOrName: string | undefined): string {
  if (!isoOrName?.trim()) return "United Kingdom";
  const key = isoOrName.trim().toUpperCase();
  return ISO_TO_COUNTRY_NAME[key] ?? isoOrName.trim();
}

function mapStripeAddressToC2O(
  addr: StripeAddress | null,
  deliveryName: string
): C2OOrderPayload["address"] {
  const line1 = addr?.line1 ?? "";
  const line2 = addr?.line2 ?? "";
  const city = addr?.city ?? "";
  const rawPostcode = addr?.postal_code ?? "";
  const postcode = rawPostcode ? normalizeUKPostcode(rawPostcode) : "";
  const country = mapCountryToC2O(addr?.country ?? "GB");
  return {
    delivery_name: deliveryName || "Customer",
    address_line_1: line1,
    address_line_2: line2 || undefined,
    city,
    postcode,
    country,
    county: addr?.state?.trim() || undefined,
  };
}

function buildPayloadFromLines(
  lines: StripeOrderLine[],
  designRows: EditorSlotDesign[],
  orderDesignUrlMap: Map<string, string>
): { products: C2OProduct[] } | { error: string } {
  const products: C2OProduct[] = [];

  for (const line of lines) {
    const product = getProductBySlug(line.product_slug);
    if (!product) {
      return { error: `Product not found for slug: ${line.product_slug}` };
    }

    const colorIndex = line.color_index ?? 0;
    const rawBreakdown = line.size_breakdown ?? {};
    const sizeBreakdown =
      typeof rawBreakdown === "object" && rawBreakdown !== null
        ? rawBreakdown
        : {};

    const lineDesigns = designRows.filter((d) => d.line_id === line.line_id);
    const logos: C2OProduct["logos"] = { logo: [] };

    for (const d of lineDesigns) {
      const state = d.build_state_json as BuildState | null;
      const type = state?.step2;
      const positionCode = state?.step3;
      if (!type || !positionCode || !d.png_storage_path) continue;

      const designUrl =
        orderDesignUrlMap.get(`${line.line_id}-slot${d.slot}`) ??
        getDesignPublicUrl(PREVIEW_BUCKET, d.png_storage_path);
      if (!designUrl) continue;

      const widthCm = state?.step5?.widthCm ?? 10;
      logos.logo.push({
        unique_id: `${line.line_id}-slot${d.slot}`,
        file: designUrl,
        position: positionCode,
        width: String(Math.round(widthCm)),
        type,
      });
    }

    for (const [size, qty] of Object.entries(sizeBreakdown)) {
      const numQty = typeof qty === "number" ? qty : 0;
      if (numQty > 0) {
        const sku = getSkuForSizeAndColor(
          product,
          size,
          colorIndex,
          line.color_name ?? undefined
        );
        products.push({
          sku,
          quantity: String(numQty),
          logos: logos.logo.length > 0 ? logos : undefined,
        });
      }
    }
  }

  return { products };
}

export async function submitOrderToC2O(
  stripeSessionId: string
): Promise<{ success: boolean; c2oOrderId?: string; error?: string }> {
  const c2oEnabled = process.env.C2O_ENABLED === "true";
  if (!c2oEnabled) {
    console.log("[C2O] C2O_ENABLED=false, skipping order submission for session:", stripeSessionId);
    return { success: true };
  }

  const apiKey = process.env.CLOTHES2ORDER_API_KEY;
  if (!apiKey) {
    return { success: false, error: "CLOTHES2ORDER_API_KEY not set" };
  }

  const supabase = getServerSupabase();

  const { data: order, error: orderErr } = await supabase
    .from("stripe_orders")
    .select(
      "id, stripe_session_id, shipping_address, customer_email, customer_name, customer_telephone, customer_tax_id, order_notes, delivery_method, company_name, line_ids"
    )
    .eq("stripe_session_id", stripeSessionId)
    .single();

  if (orderErr || !order) {
    return { success: false, error: `Order not found: ${orderErr?.message ?? "no data"}` };
  }

  const { data: lines, error: linesErr } = await supabase
    .from("stripe_order_lines")
    .select("line_id, product_slug, color_name, color_index, size_breakdown, representative_sku")
    .eq("stripe_session_id", stripeSessionId);

  if (linesErr || !lines?.length) {
    return { success: false, error: `Order lines not found: ${linesErr?.message ?? "empty"}` };
  }

  const lineIds = (lines as StripeOrderLine[]).map((l) => l.line_id);
  const { data: designs, error: designsErr } = await supabase
    .from("editor_slot_designs")
    .select("line_id, slot, png_storage_path, build_state_json")
    .in("line_id", lineIds);

  if (designsErr) {
    return { success: false, error: `Designs fetch failed: ${designsErr.message}` };
  }

  const designRows = (designs ?? []) as EditorSlotDesign[];
  const typedLines = lines as StripeOrderLine[];

  const orderDesignUrlMap = await copyDesignsToOrderStorage(supabase, stripeSessionId, designRows);

  const built = buildPayloadFromLines(typedLines, designRows, orderDesignUrlMap);
  if ("error" in built) {
    return { success: false, error: built.error };
  }

  const shippingAddress = (order.shipping_address ?? {}) as StripeAddress;
  const customerName = (order.customer_name as string) ?? "Customer";
  const c2oAddress = mapStripeAddressToC2O(shippingAddress, customerName);
  const customerEmail = (order.customer_email as string) ?? "";
  const customerTelephone = (order.customer_telephone as string) ?? undefined;
  const deliveryMethod = mapDeliveryMethodToC2O(
    order.delivery_method as string | null
  );
  const orderNotes = (order.order_notes as string) ?? undefined;
  const companyName = (order.company_name as string) ?? undefined;
  const customerTaxId = (order.customer_tax_id as string) ?? undefined;

  const payload: C2OOrderPayload = {
    api_key: apiKey,
    order: {
      order_id: stripeSessionId,
      delivery_method: deliveryMethod,
      order_notes: orderNotes,
    },
    customer: {
      name: customerName,
      email: customerEmail,
      telephone: customerTelephone,
      taxId: customerTaxId,
    },
    address: {
      ...c2oAddress,
      company_name: companyName,
    },
    products: { product: built.products },
  };

  const baseUrl =
    process.env.CLOTHES2ORDER_API_BASE_URL ?? "https://www.clothes2order.com";
  const endpoint = `${baseUrl.replace(/\/$/, "")}/api/v1/orders`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (process.env.C2O_TEST_MODE === "true") {
    headers["Test-Mode"] = "true";
  }

  if (process.env.C2O_DEBUG_LOG === "true") {
    const debugPayload = {
      ...payload,
      api_key: payload.api_key ? "[REDACTED]" : undefined,
    };
    console.log("\n========== C2O ORDER SUBMISSION DEBUG ==========");
    console.log("Endpoint:", endpoint);
    console.log("Test-Mode:", headers["Test-Mode"] ?? "false");
    console.log("\n--- ORDER ---");
    console.log(JSON.stringify(debugPayload.order, null, 2));
    console.log("\n--- CUSTOMER ---");
    console.log(JSON.stringify(debugPayload.customer, null, 2));
    console.log("\n--- ADDRESS ---");
    console.log(JSON.stringify(debugPayload.address, null, 2));
    console.log("\n--- PRODUCTS (SKU, quantity, logos with file URL, position, width, type) ---");
    for (const p of debugPayload.products.product) {
      console.log(`  Product: SKU=${p.sku}, qty=${p.quantity}`);
      if (p.logos?.logo?.length) {
        p.logos.logo.forEach((logo, i) => {
          console.log(`    Logo ${i + 1}: file=${logo.file}, position=${logo.position}, width=${logo.width}cm, type=${logo.type}`);
        });
      }
    }
    console.log("==================================================\n");
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text();
      return {
        success: false,
        error: `C2O API error ${res.status}: ${text.slice(0, 500)}`,
      };
    }

    const json = (await res.json()) as {
      order_details?: { order_id?: string };
      order_id?: string;
      orderId?: string;
      id?: string;
    };
    const od = json.order_details;
    const c2oOrderId = od?.order_id ?? json.order_id ?? json.orderId ?? json.id ?? undefined;

    if (process.env.C2O_DEBUG_LOG === "true") {
      console.log("\n========== C2O ORDER RESPONSE DEBUG ==========");
      console.log("Full response:", JSON.stringify(json, null, 2));
      console.log("C2O Order ID (for tracking):", c2oOrderId);
      console.log("Your order_id (stripe_session_id):", stripeSessionId);
      console.log("→ Tracking: use c2o_order_id with /api/v1/orders/fetch");
      console.log("==============================================\n");
    }

    return { success: true, c2oOrderId };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { success: false, error: `C2O request failed: ${msg}` };
  }
}
