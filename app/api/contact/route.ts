import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { IDENTITY } from "@/lib/data";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPayload(body: unknown): body is { name: string; email: string; message: string } {
  if (!body || typeof body !== "object") return false;
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || name.trim() === "") return false;
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) return false;
  if (typeof message !== "string" || message.trim() === "") return false;
  return true;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  if (!isValidPayload(body)) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { name, email, message } = body;

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: IDENTITY.email,
      subject: `New message from ${name.trim()}`,
      html: `<p><strong>From:</strong> ${name.trim()} &lt;${email.trim()}&gt;</p><p>${message.trim().replace(/\n/g, "<br>")}</p>`,
    });
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
