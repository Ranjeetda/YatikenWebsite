// Central email layer for the whole site (Resend). Every send path — Quote form,
// Contact form, Careers applications, and the chatbot lead capture — goes through
// sendEmail() so there's one place for the API key, sender, and recipient.
//
// Sends FROM a verified Resend subdomain TO the team inbox, with reply-to set to
// the visitor so hitting "reply" reaches them directly. If the API key is missing
// or Resend errors, we degrade gracefully (log + return ok:false) so a form
// submission never crashes the request — and we log enough to recover the lead.

import { Resend } from "resend";

const FROM = "Yatiken Website <noreply@send.yatiken.com>";
const TO = "contact@yatiken.com";

let client;
function getClient() {
  if (client !== undefined) return client;
  const apiKey = process.env.RESEND_API_KEY;
  client = apiKey ? new Resend(apiKey) : null;
  return client;
}

// Build a simple, readable HTML table from a { label: value } map. Empty values
// are skipped. Newlines in values are preserved.
export function fieldsToHtml(fields) {
  const rows = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([label, value]) => {
      const safe = String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\n/g, "<br/>");
      return `<tr>
        <td style="padding:6px 14px 6px 0;vertical-align:top;color:#8a8a96;font-weight:600;white-space:nowrap;">${label}</td>
        <td style="padding:6px 0;vertical-align:top;color:#15151f;">${safe}</td>
      </tr>`;
    })
    .join("");

  return `<div style="font-family:Inter,Arial,sans-serif;font-size:14px;line-height:1.6;color:#15151f;">
    <table style="border-collapse:collapse;">${rows}</table>
  </div>`;
}

// Build the HTTP response for a form route from a sendEmail() result.
// TEMPORARY soft-fail: while EMAIL_SOFT_FAIL=true (used during the Resend/domain
// migration), a failed send still returns success so the visitor sees a
// confirmation — and the full submission is logged so leads can be recovered
// from the server logs. Remove the env var (or set it to anything but "true")
// once email delivery works to restore real error responses.
export function sendResponse(result, recovery) {
  if (result.ok) return Response.json({ ok: true });

  console.error(
    "Unsent submission (logged for recovery):",
    JSON.stringify(recovery)
  );

  if (process.env.EMAIL_SOFT_FAIL === "true") {
    return Response.json({ ok: true, queued: true });
  }
  return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
}

// Send an email through Resend. Returns { ok, id?, error?, reason? }.
// Never throws — callers can rely on the boolean.
export async function sendEmail({ subject, replyTo, html, text, attachments }) {
  const resend = getClient();
  if (!resend) {
    console.error(
      "RESEND_API_KEY not set — email not sent:",
      JSON.stringify({ subject, replyTo })
    );
    return { ok: false, reason: "email_not_configured" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: replyTo || undefined,
      subject,
      ...(html ? { html } : {}),
      ...(text ? { text } : {}),
      ...(attachments && attachments.length ? { attachments } : {}),
    });

    if (error) {
      // Log enough to recover the submission if delivery failed.
      console.error(
        "Resend send failed:",
        error?.message || error,
        JSON.stringify({ subject, replyTo })
      );
      return { ok: false, error: error?.message || "send_failed" };
    }
    return { ok: true, id: data?.id };
  } catch (err) {
    console.error(
      "Resend threw:",
      err?.message || err,
      JSON.stringify({ subject, replyTo })
    );
    return { ok: false, error: String(err?.message || err) };
  }
}
