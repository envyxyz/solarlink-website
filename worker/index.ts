import { outlets } from "../src/content.ts";
import { waHref } from "../src/lib/phone.ts";
import { quoteMessage } from "../src/lib/quote.ts";
import { validate } from "./schema.ts";

type Env = {
  ASSETS: Fetcher;
  LEADS: KVNamespace;
  /** Cloudflare rate-limit binding (wrangler.jsonc `ratelimits`). Missing in a bare `wrangler dev`: then no limit. */
  RATE?: RateLimit;
  /** "1" lets the Worker hand out outlet numbers that are not client-confirmed yet (review builds only). */
  SHOW_UNCONFIRMED?: string;
};

const LEAD_TTL_SECONDS = 180 * 24 * 60 * 60;
const MAX_BODY_BYTES = 4096;

// _headers covers static files only, so API answers carry their own.
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store", "x-content-type-options": "nosniff", "x-frame-options": "DENY" } });

/** Rate-limit key: IPv4 as is, IPv6 cut to its /64 so one host cannot rotate through its own block. */
const rateKey = (ip: string) => (ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip);

async function quote(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method" }, 405);
  // A browser form on our own site always sends Origin on a POST; no Origin or another one is refused.
  if (request.headers.get("origin") !== new URL(request.url).origin) return json({ error: "origin" }, 403);
  // JSON only: a plain cross-site <form> cannot send it without a preflight.
  if (!request.headers.get("content-type")?.startsWith("application/json")) return json({ error: "type" }, 415);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return json({ error: "size" }, 413);

  // Ceiling: 5 submissions a minute per IP (the binding's limit lives in wrangler.jsonc). Before parsing, so a flood stays cheap.
  // Fails closed: a missing binding or a throwing limiter is logged loudly (alert on "RATELIMIT_UNAVAILABLE") and refused.
  // Only a review build (SHOW_UNCONFIRMED=1, e.g. bare `wrangler dev`) runs without a limiter.
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (env.RATE) {
    let allowed: boolean;
    try {
      allowed = (await env.RATE.limit({ key: rateKey(ip) })).success;
    } catch (e) {
      console.error("RATELIMIT_UNAVAILABLE: limiter threw", e instanceof Error ? e.message : "unknown");
      return json({ error: "unavailable" }, 503);
    }
    if (!allowed) return json({ error: "rate" }, 429);
  } else if (env.SHOW_UNCONFIRMED !== "1") {
    console.error("RATELIMIT_UNAVAILABLE: RATE binding missing");
    return json({ error: "unavailable" }, 503);
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).length > MAX_BODY_BYTES) return json({ error: "size" }, 413);
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return json({ error: "json" }, 400);
  }

  const v = validate(raw);
  if (!v.ok) return v.reason === "invalid" ? json({ error: "invalid", fields: v.fields }, 400) : json({ error: v.reason }, 400);
  const q = v.data;

  const outlet = outlets.find((o) => o.slug === q.city);
  if (!outlet) return json({ error: "invalid", fields: ["city"] }, 400);

  // Store first, WhatsApp second. A storage failure never strands the visitor (the link still comes back) but it is
  // never a success: 502 with stored:false, and a log line to alert on ("LEAD_STORE_FAILED", no personal data).
  const id = `${new Date().toISOString()}_${crypto.randomUUID()}`;
  const { website: _honeypot, elapsed: _elapsed, ...lead } = q;
  let stored = true;
  try {
    await env.LEADS.put(`lead:${id}`, JSON.stringify({ ...lead, outlet: outlet.slug, receivedAt: new Date().toISOString() }), { expirationTtl: LEAD_TTL_SECONDS });
  } catch (e) {
    stored = false;
    console.error("LEAD_STORE_FAILED", outlet.slug, e instanceof Error ? e.message : "unknown");
  }

  // The visitor's own text goes in the wa.me link. An unconfirmed number is not handed out unless this is a review build.
  const number = outlet.whatsapp.confirmed || env.SHOW_UNCONFIRMED === "1" ? outlet.whatsapp.value : null;
  const whatsapp = number ? waHref(number, quoteMessage({ ...q, city: outlet.city })) : null;
  return stored ? json({ whatsapp, stored }) : json({ error: "store", whatsapp, stored }, 502);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/quote" || pathname === "/api/quote/") return quote(request, env);
    if (pathname.startsWith("/api/")) return json({ error: "not found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
