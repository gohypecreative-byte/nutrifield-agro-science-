import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { escapeHtml, sendNotificationEmail } from "@/lib/mailer";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`soil-booking:${ip}`, 5, 10 * 60 * 1000);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many booking attempts. Please wait ${limit.retryAfterSeconds} seconds.`,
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
    return NextResponse.json({ error: "Invalid booking payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const village = typeof body.village === "string" ? body.village.trim() : "";
  const crop = typeof body.crop === "string" ? body.crop.trim() : "Not specified";

  if (!name || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid name and 10-digit mobile number." },
      { status: 400 }
    );
  }

  const referenceNumber = `NF-SOIL-${Date.now().toString().slice(-6)}`;

  const text = [
    `New Soil Test Booking (${referenceNumber})`,
    `Name: ${name}`,
    `Phone: +91 ${phone}`,
    `Village / Block: ${village || "Not provided"}`,
    `Crop: ${crop}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;line-height:1.6;color:#132217;">
      <h2 style="color:#14532D;margin-bottom:8px;">New Soil Test Booking</h2>
      <p style="margin:0 0 12px;color:#4b5e51;">Reference Number: <strong>${escapeHtml(referenceNumber)}</strong></p>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Name</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Phone</td><td style="padding:6px 10px;border:1px solid #dce7d5;">+91 ${escapeHtml(phone)}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Village / Block</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(village || "Not provided")}</td></tr>
        <tr><td style="padding:6px 10px;border:1px solid #dce7d5;font-weight:bold;">Crop</td><td style="padding:6px 10px;border:1px solid #dce7d5;">${escapeHtml(crop)}</td></tr>
      </table>
    </div>
  `;

  const emailSent = await sendNotificationEmail({
    subject: `[Nutrifield Soil Lab] Booking ${referenceNumber} — ${name}`,
    text,
    html,
  });

  return NextResponse.json({
    ok: true,
    referenceNumber,
    emailSent,
  });
}
