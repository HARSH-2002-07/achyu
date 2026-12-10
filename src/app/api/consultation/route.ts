import { NextResponse } from "next/server";

/**
 * Mock consultation request endpoint.
 * No database, no email. Simply acknowledges the submission.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    // Light validation — name + email are the only required fields.
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";

    if (!name || !email) {
      return NextResponse.json(
        { success: false, message: "Please share your name and email." },
        { status: 400 }
      );
    }

    // Simulate a tiny bit of latency for realistic UX feedback.
    await new Promise((resolve) => setTimeout(resolve, 450));

    return NextResponse.json({
      success: true,
      message: "Got it — thanks for reaching out. One of us will write back within a couple of days.",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something glitched on our end. Mind trying again in a moment?" },
      { status: 500 }
    );
  }
}
