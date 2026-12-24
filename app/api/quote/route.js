// Quote form endpoint. Receives the quote request as JSON and emails it to the
// team via Resend (replacing the old client-side EmailJS send).

import { sendEmail, fieldsToHtml, sendResponse } from "../../lib/email";
import { allowedOrigin } from "../../lib/origin";
import { limitIp } from "../../lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 5000; // generous per-field cap to bound payloads

const clip = (v) => (typeof v === "string" ? v.slice(0, MAX).trim() : "");

export async function POST(req) {
  if (!allowedOrigin(req)) return new Response("Forbidden", { status: 403 });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await limitIp(ip)) {
    return new Response("Too many requests. Please slow down.", { status: 429 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const name = clip(body?.name);
  const email = clip(body?.email);
  const message = clip(body?.message);
  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "missing_fields" },
      { status: 400 }
    );
  }

  const fields = {
    Name: name,
    Email: email,
    Phone: clip(body?.phone),
    Company: clip(body?.company),
    Service: clip(body?.service),
    "Project details": message,
  };

  const result = await sendEmail({
    subject: `New quote request — ${name}`,
    replyTo: email,
    html: fieldsToHtml(fields),
  });

  return sendResponse(result, { type: "quote", replyTo: email, ...fields });
}
