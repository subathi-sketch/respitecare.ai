import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";

// Cache robots.txt for 1 day
export const revalidate = 86400;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers();
  const host =
    hdrs.get("x-forwarded-host") ||
    hdrs.get("host") ||
    "";
  const proto = hdrs.get("x-forwarded-proto") || "https";
  const base = host ? `${proto}://${host}` : "";

  const tenant = await resolveTenant();

  // Explicitly allow major AI / answer-engine crawlers (AEO/GEO).
  // OpenAI, Anthropic, Perplexity, Google AI Overviews, Apple Intelligence,
  // Common Crawl, and Cohere. Listing them by name signals intent even though
  // most respect the wildcard rule.
  const aiBots = [
    "GPTBot",
    "ChatGPT-User",
    "OAI-SearchBot",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "cohere-ai",
    "CCBot",
    "Bytespider",
    "Amazonbot",
    "DuckAssistBot",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...aiBots.map((ua) => ({ userAgent: ua, allow: "/" })),
    ],
    sitemap: base ? `${base}/sitemap.xml` : undefined,
    host: tenant?.brand?.domain,
  };
}
