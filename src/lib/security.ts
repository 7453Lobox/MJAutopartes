// Seguridad a nivel de petición: bloqueo de raspadores, límite de peticiones y cabeceras.
// Sin dependencias externas: funciona en cualquier hosting compatible con Fetch API.

export const BLOCKED_BOTS = [
  "GPTBot", "ChatGPT-User", "CCBot", "Bytespider", "anthropic-ai", "ClaudeBot", "Claude-Web",
  "Google-Extended", "FacebookBot", "Meta-ExternalAgent", "Diffbot", "Omgilibot", "Amazonbot",
  "ImagesiftBot", "cohere-ai", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "PetalBot",
  "DataForSeoBot", "scrapy", "python-requests", "python-urllib", "aiohttp", "Go-http-client",
  "node-fetch", "axios", "HeadlessChrome", "PhantomJS", "wget", "libwww-perl", "httpclient",
];

export function isBlockedBot(ua: string | null): boolean {
  if (!ua) return true;
  const l = ua.toLowerCase();
  return BLOCKED_BOTS.some((b) => l.includes(b.toLowerCase()));
}

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

/** Ventana fija en memoria por instancia. En producción complementar con el WAF del hosting. */
export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()) {
  const b = buckets.get(key);
  if (!b || b.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 10_000) for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
    return { ok: true, remaining: limit - 1, retryAfter: 0 };
  }
  b.count++;
  return { ok: b.count <= limit, remaining: Math.max(0, limit - b.count), retryAfter: Math.ceil((b.reset - now) / 1000) };
}

export const LIMITS = { page: 120, api: 20, windowMs: 60_000 };

export function clientIp(req: Request) {
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export function securityHeaders(h: Headers, prod: boolean) {
  h.set("X-Content-Type-Options", "nosniff");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  h.set("Cross-Origin-Opener-Policy", "same-origin");
  h.set("X-Robots-Tag", "noai, noimageai");
  if (prod) {
    h.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
    h.set(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: blob:",
        "media-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' https://wa.me",
        "frame-ancestors 'self'",
        "upgrade-insecure-requests",
      ].join("; "),
    );
  }
}
