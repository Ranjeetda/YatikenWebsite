// Shared origin guard for our POST API routes. Only accept requests that
// originate from our own site (or localhost in dev). Used by the chat endpoint
// and the form endpoints (quote, contact, careers).

export function allowedOrigin(req) {
  const origin = req.headers.get("origin") || req.headers.get("referer") || "";
  if (!origin) return true; // some browsers omit it for same-origin POSTs
  try {
    const host = new URL(origin).hostname;
    return (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.endsWith("yatiken.com") ||
      host.endsWith("vercel.app")
    );
  } catch {
    return false;
  }
}
