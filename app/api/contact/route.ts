import { NextResponse } from "next/server";
import { z } from "zod";

const contactPayloadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Honeypot check — reject bots silently
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ message: "Message received." }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL to .env.local.",
      },
      { status: 503 }
    );
  }

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: parsed.data.email,
      subject: `Portfolio inquiry from ${parsed.data.name}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
    }),
  });

  if (!resendResponse.ok) {
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json(
    { message: "Message sent. Thanks for reaching out." },
    { status: 200 }
  );
}
