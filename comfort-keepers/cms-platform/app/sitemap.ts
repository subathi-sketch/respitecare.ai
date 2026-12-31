import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { canonicalAliasForKind, kindRoutesForBrand } from "@/lib/brands/routes";
import { getBlogPostsForBrand, getTopicsForBrand } from "@/lib/wp/blog-loader";
import { getPublicLocationsForBrand } from "@/lib/wp/location-loader";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

// Cache the sitemap for 1 hour (3600 seconds) to reduce API load
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || "";
  const proto = hdrs.get("x-forwarded-proto") || "https";
  const requestBase = host ? `${proto}://${host.split(":")[0]}` : "";

  const tenant = await resolveTenant();
  if (!tenant || !requestBase) return [];

  const { brand, subdomain } = tenant;
  const isRespiteCare = brand.domain === RESPITE_CARE_DOMAIN;
  const base = isRespiteCare ? `https://${brand.domain}` : requestBase;
  const now = isRespiteCare ? undefined : new Date();

  // Parallel fetching for efficiency
  const [allPosts, allLocations, topics] = await Promise.all([
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    isRespiteCare ? [] : getPublicLocationsForBrand(brand),
    getTopicsForBrand(brand.databaseId, { subdomain })
  ]);

  const entries: MetadataRoute.Sitemap = [];

  // 1. Static & Core Pages
  if (!subdomain) {
    // Apex-only static pages
    entries.push(
      { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
      { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
      { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 }
    );
    if (brand.domain !== RESPITE_CARE_DOMAIN || brand.legal.privacyBody?.trim()) {
      entries.push({ url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 });
    }
    if (brand.domain !== RESPITE_CARE_DOMAIN || brand.legal.termsBody?.trim()) {
      entries.push({ url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 });
    }

    // 2. City Subdomain Homepages (Apex Sitemap only)
    // Filter out locations with external links to avoid cross-domain sitemap errors
    // RespiteCare city hosts have their own sitemaps.
    const localLocations = isRespiteCare ? [] : allLocations.filter(l => !l.externalLink);
    for (const loc of localLocations) {
      entries.push({
        url: `https://${loc.slug}.${brand.domain}/`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } else {
    // Subdomain (City) Homepage
    entries.push({
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    });
  }

  // 3. Blog Kinds & Posts
  //
  // Only the canonical alias for each kind is listed: duplicate aliases (e.g.
  // /guides and /handbooks on the same brand) render the same posts and every
  // non-canonical request 308-redirects to the canonical one.
  const kindRoutes = kindRoutesForBrand(brand);
  if (kindRoutes) {
    // kindSlug → canonical alias, in KIND_ROUTES order.
    const canonicalAliases = new Map<string, string>();
    for (const kindSlug of new Set(Object.values(kindRoutes))) {
      const alias = canonicalAliasForKind(brand, kindSlug);
      if (alias) canonicalAliases.set(kindSlug, alias);
    }

    for (const [kindSlug, alias] of canonicalAliases) {
      // Kind Root (e.g. /caregivers)
      entries.push({
        url: `${base}/${alias}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.6,
      });

      // Individual Posts
      const kindPosts = allPosts.filter((post) =>
        post.kindSlug === kindSlug &&
        (!isRespiteCare || (!/\b(?:noindex|none)\b/i.test(post.robots ?? "") &&
          (!subdomain || post.locationSlugs.length > 0))),
      );
      for (const post of kindPosts) {
        entries.push({
          url: `${base}/${alias}/${post.slug}`,
          lastModified: post.modified ? new Date(post.modified) : now,
          changeFrequency: "monthly",
          priority: 0.5,
        });
      }
    }

    // 4. Topic Archives
    //
    // Topics are brand-wide, not per-kind, and live at /topics/<slug> — the
    // old /<alias>/topics/<slug> URL never existed and 404'd.
    for (const topic of topics) {
      entries.push({
        url: `${base}/topics/${topic.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.4,
      });
    }
  }

  return entries;
}
