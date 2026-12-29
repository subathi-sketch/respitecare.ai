import type { Brand } from "@/lib/tenant/resolve-brand";
import { canonicalAliasForKind, kindRoutesForBrand } from "@/lib/brands/routes";

/**
 * Rewrites links inside a rendered blog body so they point at pages that exist.
 *
 * WordPress bodies are authored once and shared across brands, so they carry
 * hard-coded paths like `/handbooks/what-is-respite-care`. On a brand whose
 * alias for that kind is different (or whose post library never had that slug)
 * those anchors 404. This helper is the single place that repairs them:
 *
 * - `<alias>/<slug>` where `<slug>` belongs to one of the brand's posts →
 *   rewrite to `/<canonicalAlias(post.kindSlug)>/<slug>`.
 * - `<alias>/<slug>` where the slug does NOT exist on this brand → unwrap the
 *   anchor, keeping its text (no dead link left behind).
 * - `<non-canonical-alias>` list links → rewrite to the canonical alias.
 * - Everything else (external links, anchors, mailto, unknown paths) is left
 *   untouched.
 *
 * Only same-site paths count: relative paths (`/handbooks/x`), absolute URLs on
 * the brand's apex domain, and absolute URLs on any of its city subdomains.
 */

export type InternalLinkPost = { slug: string; kindSlug: string | null };

export type RewriteInternalLinksOptions = {
  /** Brand whose aliases + posts scope the rewrite. */
  brand: Pick<Brand, "domain">;
  /** Every post published for this brand (all kinds), used to validate slugs. */
  posts: readonly InternalLinkPost[];
  /** Extra hostnames to treat as same-site (e.g. the current request host). */
  extraHosts?: readonly string[];
};

type ParsedHref = { host: string | null; path: string; suffix: string };

const ANCHOR_RE = /<a\b[^>]*>[\s\S]*?<\/a>/gi;
const OPEN_TAG_RE = /^<a\b[^>]*>/i;
const CLOSE_TAG_RE = /<\/a>\s*$/i;
/** Raw-text elements; the capture group keeps them in String.split output. */
const RAW_TEXT_RE = /(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/gi;

/**
 * The rewritten href is always written in double quotes, but the original may
 * have been single-quoted and contain `"`, `<` or `>` in its query or hash.
 * Percent-encode them so the value cannot break out of the attribute.
 */
function safeSuffix(suffix: string): string {
  return suffix.replace(/["<>]/g, (c) => encodeURIComponent(c));
}

function normalizeHost(host: string): string {
  return host
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/^www\./, "");
}

/** Split an href into host (null when relative), path, and ?query#hash suffix. */
function parseHref(href: string): ParsedHref | null {
  if (!href) return null;
  // Anchors, query-only links, mailto:, tel:, javascript:, data: — not ours.
  if (href.startsWith("#") || href.startsWith("?")) return null;

  let rest = href;
  let host: string | null = null;

  if (rest.startsWith("//")) {
    try {
      const url = new URL(`https:${rest}`);
      host = url.host;
      rest = `${url.pathname}${url.search}${url.hash}`;
    } catch {
      return null;
    }
  } else if (/^[a-z][a-z0-9+.-]*:/i.test(rest)) {
    // Absolute URL. Only http(s) can point at our pages.
    if (!/^https?:/i.test(rest)) return null;
    try {
      const url = new URL(rest);
      host = url.host;
      rest = `${url.pathname}${url.search}${url.hash}`;
    } catch {
      return null;
    }
  }

  if (!rest.startsWith("/")) return null;

  let suffix = "";
  const hashIdx = rest.indexOf("#");
  if (hashIdx !== -1) {
    suffix = rest.slice(hashIdx);
    rest = rest.slice(0, hashIdx);
  }
  const queryIdx = rest.indexOf("?");
  if (queryIdx !== -1) {
    suffix = rest.slice(queryIdx) + suffix;
    rest = rest.slice(0, queryIdx);
  }

  return { host, path: rest, suffix };
}

function unwrapAnchor(anchor: string): string {
  return anchor.replace(OPEN_TAG_RE, "").replace(CLOSE_TAG_RE, "");
}

export function rewriteInternalLinks(
  html: string | null | undefined,
  options: RewriteInternalLinksOptions
): string | null {
  if (!html) return html ?? null;

  const routes = kindRoutesForBrand(options.brand);
  if (!routes) return html;

  const aliasToKind = new Map(Object.entries(routes));
  const canonicalByAlias = new Map<string, string>();
  for (const [alias, kindSlug] of aliasToKind) {
    const canonical = canonicalAliasForKind(options.brand, kindSlug);
    if (canonical) canonicalByAlias.set(alias, canonical);
  }

  const brandDomain = normalizeHost(options.brand.domain);
  const extraHosts = new Set((options.extraHosts ?? []).map(normalizeHost).filter(Boolean));

  // slug → canonical alias for the post's own kind. Posts with a kind the brand
  // has no route for cannot be linked at all, so they are not indexed here.
  const slugToAlias = new Map<string, string>();
  for (const post of options.posts) {
    if (!post.slug) continue;
    const alias = canonicalAliasForKind(options.brand, post.kindSlug);
    if (alias && !slugToAlias.has(post.slug)) slugToAlias.set(post.slug, alias);
  }

  const isSameSite = (host: string | null): boolean => {
    if (host === null) return true;
    const clean = normalizeHost(host);
    if (!clean) return false;
    return clean === brandDomain || clean.endsWith(`.${brandDomain}`) || extraHosts.has(clean);
  };

  const rewriteAnchors = (fragment: string): string => fragment.replace(ANCHOR_RE, (anchor) => {
    const hrefMatch = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(anchor);
    if (!hrefMatch) return anchor;

    const href = (hrefMatch[1] ?? hrefMatch[2] ?? "").trim();
    const parsed = parseHref(href);
    if (!parsed || !isSameSite(parsed.host)) return anchor;

    // Split into path segments, ignoring empty ones (`/handbooks/x/`).
    const segments = parsed.path.split("/").filter(Boolean);
    if (segments.length === 0 || segments.length > 2) return anchor;

    let alias: string;
    let slug: string | null = null;
    try {
      alias = decodeURIComponent(segments[0]);
      slug = segments.length === 2 ? decodeURIComponent(segments[1]) : null;
    } catch {
      return anchor;
    }
    if (!aliasToKind.has(alias)) return anchor;

    const canonical = canonicalByAlias.get(alias);
    if (!canonical) return anchor;

    if (slug === null) {
      // List page on a duplicate alias (e.g. /guides → /handbooks).
      if (canonical === alias) return anchor;
      return anchor.replace(hrefMatch[0], `href="/${canonical}${safeSuffix(parsed.suffix)}"`);
    }

    const targetAlias = slugToAlias.get(slug);
    if (!targetAlias) {
      // The post does not exist on this brand: keep the text, drop the anchor.
      return unwrapAnchor(anchor);
    }

    const nextHref = `/${targetAlias}/${slug}${safeSuffix(parsed.suffix)}`;
    return anchor.replace(hrefMatch[0], `href="${nextHref}"`);
  });

  // Leave <script>/<style> contents alone: an "<a" there is code, not markup.
  return html
    .split(RAW_TEXT_RE)
    .map((part, i) => (i % 2 === 1 ? part : rewriteAnchors(part)))
    .join("");
}
