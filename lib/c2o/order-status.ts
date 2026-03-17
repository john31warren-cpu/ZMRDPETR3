/**
 * C2O Check Order Status API – fetch order status, tracking link, progress images.
 * Endpoint: POST https://www.clothes2order.com/api/v1/orders/fetch
 *
 * C2O recommends cache 24h – for Dispatched orders, don't call again (tracking_link is final).
 */

export type C2OOrderStatus = {
  order_status: string;
  tracking_link: string | null;
  shipped_by: string | null;
  progress_images: string[];
  c2o_order_id: string | null;
  your_order_id: string | null;
  net_order_value: string | null;
  gross_order_value: string | null;
  est_dispatch_date: string | null;
};

type C2OFetchResponse = {
  status?: { code?: string; msg?: string };
  order_details?: {
    c2o_order_id?: string;
    your_order_id?: string;
    net_order_value?: string;
    gross_order_value?: string;
    est_dispatch_date?: string;
    order_status?: string;
    shipped_by?: string;
    tracking_link?: string;
    progress_images?: { progress_image?: string | string[] };
  };
};

function parseProgressImages(od: C2OFetchResponse["order_details"]): string[] {
  const pi = od?.progress_images;
  if (!pi || typeof pi !== "object") return [];
  const img = (pi as { progress_image?: string | string[] }).progress_image;
  if (!img) return [];
  if (Array.isArray(img)) return img.filter((u): u is string => typeof u === "string");
  return typeof img === "string" ? [img] : [];
}

export async function fetchOrderStatus(params: {
  c2oOrderId?: string;
  yourOrderId?: string;
}): Promise<C2OOrderStatus> {
  const apiKey = process.env.CLOTHES2ORDER_API_KEY;
  const baseUrl =
    process.env.CLOTHES2ORDER_API_BASE_URL ?? "https://www.clothes2order.com";

  if (!apiKey) {
    throw new Error("CLOTHES2ORDER_API_KEY not set");
  }

  const order: Record<string, string> = {};
  if (params.c2oOrderId) order.c2o_order_id = params.c2oOrderId;
  if (params.yourOrderId) order.your_order_id = params.yourOrderId;

  if (Object.keys(order).length === 0) {
    throw new Error("Either c2oOrderId or yourOrderId must be provided");
  }

  const url = `${baseUrl.replace(/\/$/, "")}/api/v1/orders/fetch`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ api_key: apiKey, order }),
  });

  const data = (await res.json()) as C2OFetchResponse;

  if (!res.ok) {
    throw new Error(
      data.status?.msg ?? `C2O API error: ${res.status} ${res.statusText}`
    );
  }

  if (data.status?.code !== "OK") {
    throw new Error(data.status?.msg ?? "C2O API returned non-OK status");
  }

  const od = data.order_details ?? {};

  return {
    order_status: od.order_status ?? "",
    tracking_link: od.tracking_link ?? null,
    shipped_by: od.shipped_by ?? null,
    progress_images: parseProgressImages(od),
    c2o_order_id: od.c2o_order_id ?? null,
    your_order_id: od.your_order_id ?? null,
    net_order_value: od.net_order_value ?? null,
    gross_order_value: od.gross_order_value ?? null,
    est_dispatch_date: od.est_dispatch_date ?? null,
  };
}
