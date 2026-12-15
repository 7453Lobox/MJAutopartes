import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { clientIp, isBlockedBot, LIMITS, rateLimit, securityHeaders } from "./lib/security";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const prod = import.meta.env.PROD;
    const url = new URL(request.url);
    const publicFile = url.pathname === "/robots.txt" || url.pathname === "/llms.txt";
    if (prod && !publicFile && isBlockedBot(request.headers.get("user-agent"))) {
      return new Response("Forbidden", { status: 403 });
    }
    const isApi = url.pathname.startsWith("/_serverFn") || url.pathname.startsWith("/api/");
    const rl = rateLimit(`${isApi ? "api" : "page"}:${clientIp(request)}`, isApi ? LIMITS.api : LIMITS.page, LIMITS.windowMs);
    if (!rl.ok) {
      return new Response("Demasiadas peticiones. Intenta de nuevo en un momento.", {
        status: 429,
        headers: { "retry-after": String(rl.retryAfter), "content-type": "text/plain; charset=utf-8" },
      });
    }
    try {
      const handler = await getServerEntry();
      const raw = await normalizeCatastrophicSsrResponse(await handler.fetch(request, env, ctx));
      const response = new Response(raw.body, raw);
      securityHeaders(response.headers, prod);
      return response;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
