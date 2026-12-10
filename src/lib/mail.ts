// Server-side only: imported by route handlers, never by client components.
import { CONTACT } from "./contact";

/**
 * Sends an email through Resend's REST API (https://resend.com/docs/api-reference/emails/send-email).
 *
 * Env vars:
 *   RESEND_API_KEY  required in production
 *   MAIL_TO         where enquiries go (defaults to CONTACT.email)
 *   MAIL_FROM       sender, e.g. "Achyu Website <bookings@yourdomain.com>".
 *                   Defaults to Resend's test sender, which can only deliver to
 *                   the email address the Resend account was created with.
 *
 * Without RESEND_API_KEY in development, the email is printed to the server
 * console instead, so the forms can be tested locally.
 */
export async function sendMail(opts: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<{ ok: true } | { ok: false; error: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.MAIL_TO || CONTACT.email;
  const from = process.env.MAIL_FROM || "Achyu Website <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log(
        `\n[mail:dev] RESEND_API_KEY not set — not sending.\nTo: ${to}\nReply-To: ${opts.replyTo ?? "-"}\nSubject: ${opts.subject}\n\n${opts.text}\n`
      );
      return { ok: true };
    }
    console.error("[mail] RESEND_API_KEY is not set; cannot send enquiry email.");
    return { ok: false, error: "Email is not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: opts.subject,
        html: opts.html,
        text: opts.text,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[mail] Resend responded ${res.status}: ${detail}`);
      return { ok: false, error: `Resend ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    console.error("[mail] Failed to reach Resend", err);
    return { ok: false, error: "Network error" };
  }
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Builds a plain two-column table email from label/value rows, skipping empty values. */
export function renderEnquiry(title: string, rows: [string, string | undefined][]) {
  const filled = rows.filter(([, v]) => v && v.trim()) as [string, string][];
  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#3a3530;background:#faf7f2;padding:24px">
<h2 style="margin:0 0 16px;font-weight:600">${escapeHtml(title)}</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;background:#fff;border:1px solid #e8dfd3;max-width:640px;width:100%">
${filled
  .map(
    ([k, v]) =>
      `<tr><td style="border-bottom:1px solid #e8dfd3;color:#8a9b82;width:180px;vertical-align:top">${escapeHtml(k)}</td><td style="border-bottom:1px solid #e8dfd3;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
  )
  .join("\n")}
</table>
<p style="color:#8a8580;font-size:12px;margin-top:16px">Sent from the Achyu website. Reply to this email to answer the guest directly.</p>
</body></html>`;
  const text = `${title}\n\n${filled.map(([k, v]) => `${k}: ${v}`).join("\n")}`;
  return { html, text };
}

export function str(v: unknown, max = 2000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
