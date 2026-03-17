/**
 * Sends order confirmation email to customer after successful payment.
 * Uses Resend (resend.com).
 */

import { Resend } from "resend";

type LineItem = {
  id?: string;
  description: string | null;
  quantity: number;
  amount_total: number;
};

type Address = {
  line1?: string;
  line2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
} | Record<string, unknown> | null;

export type OrderConfirmationParams = {
  to: string;
  orderNumber: string;
  c2oOrderId?: string | null;
  lineItems: LineItem[];
  shippingAddress: Address | null;
  amountTotal: number;
  currency: string;
  trackUrl?: string | null;
};

function formatAmount(cents: number, currency: string): string {
  const symbol = currency.toUpperCase() === "GBP" ? "£" : currency.toUpperCase() + " ";
  return `${symbol}${(cents / 100).toFixed(2)}`;
}

function formatAddress(addr: Address | null): string {
  if (!addr || typeof addr !== "object") return "—";
  const a = addr as Record<string, unknown>;
  const parts = [
    a.line1,
    a.line2,
    [a.city, a.state].filter(Boolean).join(", "),
    a.postal_code,
    a.country,
  ].filter(Boolean);
  return parts.join("\n") || "—";
}

export async function sendOrderConfirmation(
  params: OrderConfirmationParams
): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? process.env.RESEND_FROM ?? "orders@example.com";

  if (!apiKey) {
    console.warn("[email] RESEND_API_KEY not set, skipping order confirmation");
    return { success: true };
  }

  const { to, orderNumber, c2oOrderId, lineItems, shippingAddress, amountTotal, currency, trackUrl } =
    params;

  const siteName = process.env.SITE_NAME ?? "Workwear&Print";

  const itemsHtml = lineItems
    .map(
      (item) =>
        `<tr>
          <td style="padding: 8px 12px; border-bottom: 1px solid #eee;">${item.description ?? "Item"}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #eee; text-align: right;">${formatAmount(item.amount_total, currency)}</td>
        </tr>`
    )
    .join("");

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 24px;">
  <h1 style="font-size: 24px; margin-bottom: 8px;">Order confirmed</h1>
  <p style="color: #666; margin-bottom: 24px;">Thank you for your order at ${siteName}.</p>

  <p><strong>Order number:</strong> ${orderNumber}${c2oOrderId ? ` (C2O: ${c2oOrderId})` : ""}</p>

  <h2 style="font-size: 18px; margin-top: 24px; margin-bottom: 12px;">Order summary</h2>
  <table style="width: 100%; border-collapse: collapse;">
    <thead>
      <tr style="background: #f5f5f5;">
        <th style="padding: 8px 12px; text-align: left;">Item</th>
        <th style="padding: 8px 12px; text-align: center;">Qty</th>
        <th style="padding: 8px 12px; text-align: right;">Price</th>
      </tr>
    </thead>
    <tbody>
      ${itemsHtml}
    </tbody>
  </table>
  <p style="margin-top: 12px; font-weight: bold;">Total: ${formatAmount(amountTotal, currency)}</p>

  <h2 style="font-size: 18px; margin-top: 24px; margin-bottom: 12px;">Delivery address</h2>
  <pre style="background: #f9f9f9; padding: 16px; border-radius: 8px; white-space: pre-wrap; font-family: inherit;">${formatAddress(shippingAddress)}</pre>

  ${trackUrl ? `<p style="margin-top: 24px;"><a href="${trackUrl}" style="display: inline-block; background: #0d9488; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Track your order</a></p>` : ""}

  <p style="margin-top: 32px; color: #666; font-size: 14px;">If you have any questions, please contact us.</p>
</body>
</html>
`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Order confirmation – ${orderNumber}`,
      html,
    });

    if (error) {
      console.error("[email] Resend error:", error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[email] send failed:", msg);
    return { success: false, error: msg };
  }
}
