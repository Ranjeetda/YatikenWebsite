// Quota & abuse protection for the chatbot endpoint, backed by Upstash Redis so
// limits are GLOBAL (shared across all serverless instances) — unlike an
// in-memory map, which resets per instance.
//
// Two guards:
//   limitIp(ip)     -> per-visitor sliding-window rate limit
//   underBudget()   -> global daily call ceiling that protects the LLM quota
//
// If the Upstash env vars are absent (e.g. local dev without Redis), both guards
// degrade to permissive no-ops so the app still runs — same graceful-degradation
// pattern used for EmailJS.

import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

// Per-IP: at most 8 chat requests per 60s.
const IP_WINDOW = "60 s";
const IP_MAX = 8;

// Global daily ceiling on LLM calls. Kept safely under Groq's per-model
// requests-per-day so a traffic spike can't exhaust the real quota. Tune via env.
const DAILY_BUDGET = Number(process.env.GROQ_DAILY_BUDGET || 800);
const DAY_SECONDS = 60 * 60 * 25; // 25h TTL so the counter always expires

let redis;
let ipLimiter;

function getRedis() {
  if (redis !== undefined) return redis;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  redis = url && token ? new Redis({ url, token }) : null;
  return redis;
}

function getIpLimiter() {
  if (ipLimiter !== undefined) return ipLimiter;
  const r = getRedis();
  ipLimiter = r
    ? new Ratelimit({
        redis: r,
        limiter: Ratelimit.slidingWindow(IP_MAX, IP_WINDOW),
        prefix: "yati:ip",
        analytics: false,
      })
    : null;
  return ipLimiter;
}

// Returns true if this IP is over its rate limit. No-op (false) without Upstash.
export async function limitIp(ip) {
  const limiter = getIpLimiter();
  if (!limiter) return false;
  try {
    const { success } = await limiter.limit(ip || "unknown");
    return !success;
  } catch {
    // Never let a Redis hiccup take down chat — fail open.
    return false;
  }
}

// UTC date key, e.g. "2026-06-22". `now` is injected so this stays testable and
// avoids any environment that forbids argless Date construction.
function dayKey(now) {
  return new Date(now).toISOString().slice(0, 10);
}

// Increments today's global call counter and reports whether we're still under
// the daily budget. Without Upstash this always returns true (allow).
export async function underBudget(now = Date.now()) {
  const r = getRedis();
  if (!r) return true;
  try {
    const key = `yati:calls:${dayKey(now)}`;
    const count = await r.incr(key);
    if (count === 1) await r.expire(key, DAY_SECONDS);
    return count <= DAILY_BUDGET;
  } catch {
    // Fail open so a Redis outage doesn't silently disable the bot.
    return true;
  }
}
