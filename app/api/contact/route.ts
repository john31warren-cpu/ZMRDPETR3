import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const CONTACT_EMAIL = process.env.EMAIL_FROM ?? "workwearcustomprint@gmail.com";
const SITE_NAME = process.env.SITE_NAME ?? "Workwear&Print";

function isNonEmptyString(v: unknown): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone") ?? "";
    const subject = formData.get("subject");
    const message = formData.get("message");
    const attachment = formData.get("attachment") as File | null;

    if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(subject) || !isNonEmptyString(message)) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, subject, message" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.warn("[contact] RESEND_API_KEY not set, contact form will not send email");
      return NextResponse.json({ ok: true });
    }

    const resend = new Resend(apiKey);

    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      ``,
      `Subject: ${subject}`,
      ``,
      `Message:`,
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const attachments: { filename: string; content: Buffer }[] = [];
    if (attachment && attachment.size > 0) {
      const buffer = Buffer.from(await attachment.arrayBuffer());
      attachments.push({
        filename: attachment.name || "attachment",
        content: buffer,
      });
    }

    const { error } = await resend.emails.send({
      from: CONTACT_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `[${SITE_NAME}] Contact: ${subject}`,
      text: textBody,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
