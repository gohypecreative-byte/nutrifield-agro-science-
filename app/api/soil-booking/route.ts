import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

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

  if (!name || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid name and 10-digit mobile number." },
      { status: 400 }
    );
  }

  const referenceNumber = `NF-SOIL-${Date.now().toString().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    referenceNumber,
  });
}
