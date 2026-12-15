import nodemailer from "nodemailer";

interface EmailPayload {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Sends a notification email to the configured recipient using SMTP (Nodemailer)
 * or Resend if RESEND_API_KEY is configured. Returns false without throwing if
 * credentials are not yet configured in environment variables.
 */
export async function sendNotificationEmail(payload: EmailPayload): Promise<boolean> {
  const toEmail = process.env.ENQUIRY_TO_EMAIL || "reyan2882@gmail.com";
  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER || "onboarding@resend.dev";

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || "587");
    const secure = process.env.SMTP_SECURE === "true" || port === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    try {
      await transporter.sendMail({
        from: `"Nutrifield Website" <${fromEmail}>`,
        to: toEmail,
        replyTo: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html,
      });
      return true;
    } catch (err) {
      console.error("[mailer] SMTP send failed:", err);
      return false;
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Nutrifield Website <${fromEmail}>`,
          to: [toEmail],
          reply_to: payload.replyTo,
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        }),
      });
      if (!res.ok) {
        console.error("[mailer] Resend API error:", res.status, await res.text());
        return false;
      }
      return true;
    } catch (err) {
      console.error("[mailer] Resend fetch failed:", err);
      return false;
    }
  }

  console.warn("[mailer] Neither SMTP_* nor RESEND_API_KEY is configured; email skipped.");
  return false;
}
