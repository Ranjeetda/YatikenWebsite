// Contact form endpoint. Receives the contact message as JSON and emails it to
// the team via Resend (replacing the old client-side EmailJS send).

import { sendEmail, fieldsToHtml, sendResponse } from "../../lib/email";
import { allowedOrigin } from "../../lib/origin";
import { limitIp } from "../../lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 5000;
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

  const firstName = clip(body?.firstName);
  const lastName = clip(body?.lastName);
  const email = clip(body?.email);
  const message = clip(body?.message);
  if (!email || (!message && !firstName)) {
    return Response.json(
      { ok: false, error: "missing_fields" },
      { status: 400 }
    );
  }

  const subjects = Array.isArray(body?.subjects)
    ? body.subjects.map((s) => clip(s)).filter(Boolean).join(", ")
    : "";

  const fullName = [firstName, lastName].filter(Boolean).join(" ") || "(no name)";

  const fields = {
    Name: fullName,
    Email: email,
    Phone: clip(body?.phone),
    Subjects: subjects,
    Message: message,
  };

  const result = await sendEmail({
    subject: `New contact message — ${fullName}`,
    replyTo: email,
    html: fieldsToHtml(fields),
  });

  return sendResponse(result, { type: "contact", replyTo: email, ...fields });
}
