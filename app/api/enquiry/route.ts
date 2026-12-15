import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { escapeHtml, sendNotificationEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`enquiry:${ip}`, 5, 10 * 60 * 1000);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot bot check
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "General Enquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please provide your name and a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  const referenceId = `NF-ENQ-${Date.now().toString().slice(-6)}`;

  const text = [
    `New Website Enquiry (${referenceId})`,
    `Name: ${name}`,
    `Phone: +91 ${phone}`,
    `Email: ${email || "Not provided"}`,
    `Topic: ${topic}`,
    `Message: ${message || "Not provided"}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;line-height:1.6;color:#132217;">
      <h2 style="color:#14532D;margin-bottom:8px;">New Website Enquiry</h2>
      <p style="margin:0 0 12px;color:#4b5e51;">Reference ID: <strong>${escapeHtml(referenceId)}</strong></p>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Name</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Phone</td><td style="padding:6px 10px;border:1px solid #dce7d5;">+91 ${escapeHtml(phone)}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Email</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(email || "Not provided")}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Topic</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(topic)}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Message</td><td style="padding:6px 10px;border:1px solid #dce7d5;white-space:pre-line;">${escapeHtml(message || "Not provided")}</td></tr>
      </table>
    </div>
  `;

  const emailSent = await sendNotificationEmail({
    subject: `[Nutrifield Enquiry] ${topic} — ${name} (${referenceId})`,
    text,
    html,
    replyTo: email || undefined,
  });

  return NextResponse.json({
    ok: true,
    referenceId,
    emailSent,
    message: "Enquiry received by Nutrifield Agro Science.",
  });
}
