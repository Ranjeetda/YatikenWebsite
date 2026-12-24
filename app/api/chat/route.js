// Chatbot endpoint. Holds the secret LLM key server-side (this is the whole
// reason the site moved off static export) and streams the assistant's reply
// back to the browser as plain text.

import { chat } from "../../lib/llm";
import { systemPrompt, captureLeadTool } from "../../lib/llm/systemPrompt";
import { limitIp, underBudget } from "../../lib/ratelimit";
import { sendEmail, fieldsToHtml } from "../../lib/email";
import { allowedOrigin } from "../../lib/origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ---- limits / guardrails ----------------------------------------------------
const MAX_MESSAGES = 20; // max messages we'll accept in one request
const MAX_CHARS = 2000; // max chars per message
const MODEL_CONTEXT_MESSAGES = 8; // how many recent turns we actually send to the LLM

// Shown (instead of calling the LLM) when the daily budget is spent or the
// provider rate-limits us — keeps UX graceful and burns no quota.
const BUSY_FALLBACK =
  "We're getting a lot of questions right now — please email contact@yatiken.com or use our quick quote form at https://yatiken.com/getQuote and the team will get right back to you.";

// Headers for every streamed text response (no caching/buffering so deltas flow).
const streamHeaders = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store, no-transform",
  "X-Accel-Buffering": "no",
};

// ---- lead capture (Resend, server-side) -------------------------------------
// Emails captured leads to the team inbox via the shared email layer, with
// reply-to set to the visitor so the team can reply directly.
async function sendLeadEmail(args) {
  return sendEmail({
    subject: `New lead (Yati chatbot) — ${args.name || "visitor"}`,
    replyTo: args.email || undefined,
    html: fieldsToHtml({
      Name: args.name,
      Email: args.email,
      Phone: args.phone,
      "Interested in": args.interest || "General enquiry",
      Summary: args.summary || "Interested visitor from the website chatbot.",
      Source: "Yati chatbot",
    }),
  });
}

// ---- handler ----------------------------------------------------------------
export async function POST(req) {
  if (!allowedOrigin(req)) {
    return new Response("Forbidden", { status: 403 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await limitIp(ip)) {
    return new Response("Too many requests. Please slow down.", { status: 429 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const raw = Array.isArray(body?.messages) ? body.messages : [];
  const messages = raw
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim()
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("No user message", { status: 400 });
  }

  const encoder = new TextEncoder();

  // Daily-budget gate: if we've spent the day's allowance, don't call the LLM at
  // all — stream the busy fallback so we never burn quota past the ceiling.
  if (!(await underBudget())) {
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(BUSY_FALLBACK));
        controller.close();
      },
    });
    return new Response(stream, { headers: streamHeaders });
  }

  // Only send the most recent turns to the model (cuts tokens-per-minute usage).
  const modelMessages = messages.slice(-MODEL_CONTEXT_MESSAGES);

  const onToolCall = async (call) => {
    if (call.name === "capture_lead") {
      return await sendLeadEmail(call.args || {});
    }
    return { ok: false, error: "unknown tool" };
  };

  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const part of chat({
          system: systemPrompt,
          messages: modelMessages,
          tools: [captureLeadTool],
          onToolCall,
        })) {
          if (part.type === "text" && part.value) {
            controller.enqueue(encoder.encode(part.value));
          }
        }
      } catch (err) {
        console.error("Chat stream error:", err);
        // Provider rate-limit (429) -> busy copy; anything else -> generic snag.
        const status = err?.status ?? err?.response?.status;
        const msg =
          status === 429
            ? "\n\n" + BUSY_FALLBACK
            : "\n\nSorry — I hit a snag. Please try again, or email contact@yatiken.com.";
        controller.enqueue(encoder.encode(msg));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: streamHeaders });
}
