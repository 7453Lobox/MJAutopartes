import { describe, it, expect } from "vitest";
import { isBlockedBot, rateLimit } from "./security";

describe("security", () => {
  it("blocks scrapers and AI training bots, allows browsers and Googlebot", () => {
    expect(isBlockedBot("Mozilla/5.0 (compatible; GPTBot/1.0)")).toBe(true);
    expect(isBlockedBot("python-requests/2.31")).toBe(true);
    expect(isBlockedBot(null)).toBe(true);
    expect(isBlockedBot("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(false);
    expect(isBlockedBot("Mozilla/5.0 (Windows NT 10.0) Chrome/130 Safari/537.36")).toBe(false);
  });
  it("rate limit allows 20 API requests per minute then returns blocked", () => {
    const t = 1_000_000;
    for (let i = 0; i < 20; i++) expect(rateLimit("ip-a", 20, 60_000, t).ok).toBe(true);
    expect(rateLimit("ip-a", 20, 60_000, t).ok).toBe(false);
    expect(rateLimit("ip-a", 20, 60_000, t + 60_001).ok).toBe(true);
  });
});
