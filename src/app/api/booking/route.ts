import { NextResponse } from "next/server";
import { EMAIL_RE, renderEnquiry, sendMail, str } from "@/lib/mail";

/**
 * Achyu Ranthambore booking request (hotel, photography, wedding shoot).
 * Emails the request to MAIL_TO with Reply-To set to the guest.
 */
const SERVICES = [
  "Hotel / rooms",
  "Photography & videography",
  "Wedding photo shoot",
  "Custom",
] as const;

function bad(message: string) {
  return NextResponse.json({ success: false, message }, { status: 400 });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  if (str(body?.company)) {
    return NextResponse.json({ success: true, message: "Thanks!" });
  }

  const name = str(body?.name, 120);
  const email = str(body?.email, 200);
  const phone = str(body?.phone, 40);
  const nationality = str(body?.nationality, 40);
  const services: string[] = Array.isArray(body?.services)
    ? body.services.filter((s: unknown): s is string =>
        typeof s === "string" && (SERVICES as readonly string[]).includes(s)
      )
    : [];

  if (services.length === 0) return bad("Please pick at least one service.");
  const custom = services.includes("Custom") ? str(body?.custom, 200) : "";
  if (services.includes("Custom") && !custom) return bad("Please tell us what you'd like under Custom.");
  if (!name) return bad("Please tell us your name.");
  if (!phone) return bad("Please add a phone or WhatsApp number.");
  if (!email || !EMAIL_RE.test(email)) return bad("Please enter a valid email address.");
  if (nationality !== "Indian" && nationality !== "Foreign national")
    return bad("Please choose Indian or foreign national.");

  const wantsHotel = services.includes("Hotel / rooms");
  const arrival = str(body?.arrival, 20);
  const departure = wantsHotel ? str(body?.departure, 20) : "";
  if (arrival && departure && departure <= arrival) {
    return bad("Check-out needs to be after check-in.");
  }

  const rows: [string, string | undefined][] = [
    ["Services", services.join(", ")],
    ["Custom request", custom],
    ["Name", name],
    ["Phone / WhatsApp", phone],
    ["Email", email],
    ["Nationality", nationality],
    ["Guests", str(String(body?.guests ?? ""), 4)],
    [wantsHotel ? "Check-in" : "Date", arrival],
    ["Check-out", departure],
    ["Message", str(body?.message, 4000)],
  ];

  const { html, text } = renderEnquiry(`New Ranthambore booking request from ${name}`, rows);

  const sent = await sendMail({
    subject: `Ranthambore booking — ${services.join(" + ")} — ${name}`,
    html,
    text,
    replyTo: email,
  });

  if (!sent.ok) {
    return NextResponse.json(
      {
        success: false,
        message:
          "We couldn't send your request just now. Please try again, or message us on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({
    success: true,
    message:
      "Thank you! We've received your request and will confirm availability by email or WhatsApp, usually within 24 hours.",
  });
}
