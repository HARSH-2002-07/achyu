import { NextResponse } from "next/server";
import { EMAIL_RE, renderEnquiry, sendMail, str } from "@/lib/mail";

/**
 * Achyu Events consultation request. Emails the enquiry to MAIL_TO.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  // Honeypot: real visitors never see or fill this field.
  if (str(body?.company)) {
    return NextResponse.json({ success: true, message: "Thanks!" });
  }

  const name = str(body?.name, 120);
  const email = str(body?.email, 200);

  if (!name || !email) {
    return NextResponse.json(
      { success: false, message: "Please share your name and email." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { success: false, message: "That email address doesn't look quite right." },
      { status: 400 }
    );
  }

  const { html, text } = renderEnquiry(`New event enquiry from ${name}`, [
    ["Name", name],
    ["Email", email],
    ["Phone", str(body?.phone, 40)],
    [
      "Event type",
      str(body?.eventType, 80) === "Custom"
        ? `Custom: ${str(body?.customEvent, 120) || "(not specified)"}`
        : str(body?.eventType, 80),
    ],
    ["Preferred date", str(body?.preferredDate, 20)],
    ["Vision", str(body?.vision, 4000)],
  ]);

  const sent = await sendMail({
    subject: `Achyu Events enquiry — ${name}`,
    html,
    text,
    replyTo: email,
  });

  if (!sent.ok) {
    return NextResponse.json(
      {
        success: false,
        message: "We couldn't send that just now. Please try again, or reach us on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "Got it — thanks for reaching out. One of us will write back within a couple of days.",
  });
}
