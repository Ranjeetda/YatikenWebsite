// Careers application endpoint. Receives multipart/form-data (so the resume file
// can be attached) and emails the application to the team via Resend.

import { sendEmail, fieldsToHtml, sendResponse } from "../../lib/email";
import { allowedOrigin } from "../../lib/origin";
import { limitIp } from "../../lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX = 5000;
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXT = ["pdf", "doc", "docx"];

const clip = (v) => (typeof v === "string" ? v.slice(0, MAX).trim() : "");

export async function POST(req) {
  if (!allowedOrigin(req)) return new Response("Forbidden", { status: 403 });

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await limitIp(ip)) {
    return new Response("Too many requests. Please slow down.", { status: 429 });
  }

  let form;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "invalid_form" }, { status: 400 });
  }

  const name = clip(form.get("name"));
  const email = clip(form.get("email"));
  const phone = clip(form.get("phone"));
  const coverLetter = clip(form.get("coverLetter"));
  const job = clip(form.get("job")) || "General application";
  const resume = form.get("resume");

  if (!name || !email) {
    return Response.json(
      { ok: false, error: "missing_fields" },
      { status: 400 }
    );
  }

  // Validate the resume file.
  if (!resume || typeof resume === "string" || typeof resume.arrayBuffer !== "function") {
    return Response.json({ ok: false, error: "missing_resume" }, { status: 400 });
  }
  const ext = (resume.name?.split(".").pop() || "").toLowerCase();
  if (!ALLOWED_EXT.includes(ext)) {
    return Response.json({ ok: false, error: "bad_file_type" }, { status: 400 });
  }
  if (typeof resume.size === "number" && resume.size > MAX_RESUME_BYTES) {
    return Response.json({ ok: false, error: "file_too_large" }, { status: 400 });
  }

  const content = Buffer.from(await resume.arrayBuffer());
  if (content.length > MAX_RESUME_BYTES) {
    return Response.json({ ok: false, error: "file_too_large" }, { status: 400 });
  }

  const fields = {
    Position: job,
    Name: name,
    Email: email,
    Phone: phone,
    "Cover letter": coverLetter,
  };

  const result = await sendEmail({
    subject: `Job application — ${job}: ${name}`,
    replyTo: email,
    html: fieldsToHtml(fields),
    attachments: [{ filename: resume.name || "resume", content }],
  });

  return sendResponse(result, {
    type: "careers",
    replyTo: email,
    resumeFile: resume.name || "resume",
    ...fields,
  });
}
