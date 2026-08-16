import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Stub contact endpoint. Validates input and logs the submission.
 * Swap the body for Formspree / Resend / an email provider in production.
 */
export async function POST(request: Request) {
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Missing or invalid fields" },
      { status: 422 }
    );
  }

  // Production: forward to email/CRM. For now, record server-side.
  console.log("[contact] new submission", { name, email, message });

  return NextResponse.json({ ok: true });
}
