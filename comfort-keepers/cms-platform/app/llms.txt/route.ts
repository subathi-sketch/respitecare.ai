import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { WP_GRAPHQL_ENDPOINT } from "@/lib/wp/client";

export const dynamic = "force-dynamic";

/**
 * /llms.txt proxies to the WordPress plugin that generates the per-brand
 * llms.txt. WP is the source of truth because it knows about every published
 * post/page in real time.
 *
 * Endpoint contract (provided by the cms-platform-wp/cms-llms-txt.php plugin):
 *   GET /wp-json/cms-platform/v1/llms-txt?domain=<brand.domain>
 *     200 text/plain — the llms.txt body
 *     404           — unknown brand
 *
 * If the WP endpoint is unreachable we fall back to a minimal valid llms.txt
 * so the URL never 5xx's on the public site.
 */
export async function GET() {
  const tenant = await resolveTenant();
  if (!tenant) {
    return new NextResponse("Not found\n", { status: 404, headers: { "content-type": "text/plain" } });
  }

  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || tenant.brand.domain;
  const proto = hdrs.get("x-forwarded-proto") || "https";
  const siteUrl = `${proto}://${host.split(":")[0]}`;

  const wpBase = WP_GRAPHQL_ENDPOINT?.replace(/\/graphql\/?$/, "");
  const body = wpBase
    ? await tryFetchFromWp(wpBase, tenant.brand.domain, siteUrl)
    : null;

  const text = body ?? fallbackBody(tenant.brand.displayName, siteUrl);

  return new NextResponse(text, {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=600",
    },
  });
}

async function tryFetchFromWp(
  wpBase: string,
  domain: string,
  siteUrl: string
): Promise<string | null> {
  try {
    const url = `${wpBase}/wp-json/cms-platform/v1/llms-txt?domain=${encodeURIComponent(domain)}&site_url=${encodeURIComponent(siteUrl)}`;
    const res = await fetch(url, { next: { revalidate: 600 } });
    if (!res.ok) return null;
    const text = await res.text();
    // WP's REST error envelope returns 200 with a JSON body when the plugin
    // isn't installed. Only accept responses that look like the llms.txt spec
    // (markdown starting with `# `).
    const trimmed = text.trim();
    if (!trimmed.startsWith("# ")) return null;
    return trimmed;
  } catch {
    return null;
  }
}

function fallbackBody(name: string, siteUrl: string): string {
  return `# ${name}

> ${name} provides compassionate in-home care for older adults and family caregivers.

## Pages
- [Home](${siteUrl}/): Overview of services
- [About](${siteUrl}/about): Who we are and how we work
- [Contact](${siteUrl}/contact): Get in touch
- [Privacy Policy](${siteUrl}/privacy): How we handle your information
- [Terms of Service](${siteUrl}/terms): Terms governing use of our services
`;
}
