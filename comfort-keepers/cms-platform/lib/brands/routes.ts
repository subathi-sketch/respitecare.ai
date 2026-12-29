import type { Brand } from "@/lib/tenant/resolve-brand";

/**
 * Brand route metadata — no components, no imports from components/brands.
 *
 * `lib/brands/registry.ts` maps a domain to the React components that render
 * it, so importing it pulls every brand's page components into the bundle. That
 * is fine on the server, but two brand home pages are client components and
 * only need to know a brand's URL aliases (`kindRoutes`). Importing the registry
 * from there dragged every brand template into the browser bundle — ~1.2 MB of
 * JavaScript parsed on every page load.
 *
 * Anything a client component needs about a brand belongs here instead.
 */

/** brand domain → { url alias: post_kind taxonomy slug } */
export const KIND_ROUTES: Record<string, Record<string, string>> = {
  localhost: { stories: "story", guides: "guide" },
  "respitecare.ai": { caregivers: "story", handbooks: "guide" },
  "trustedcomfortcare.com": { articles: "story" },
  "trustedhomecare.us": { articles: "story" },
  "trustedrespitecare.com": { articles: "story" },
  "comfortcare.ai": { caregivers: "story", handbooks: "guide" },
  "veteranshomecare.ai": { caregivers: "story", handbooks: "guide", guides: "guide" },
  "veteranscareservices.com": { caregivers: "story", handbooks: "guide", guides: "guide" },
  "trustedmemorycare.com": { handbooks: "guide", stories: "story" },
  "sensimemphiscare.com": { news: "story", resources: "guide" },
  "24homecarenearme.com": { caregivers: "story", handbooks: "guide" },
  "eldercareservicesnearme.com": { caregivers: "story", handbooks: "guide" },
  "seniorcompanioncarenearme.com": {
    caregivers: "story",
    handbooks: "guide",
    stories: "story",
    guides: "guide",
  },
  "trustedseniorcarenearme.com": {
    caregivers: "story",
    handbooks: "guide",
    stories: "story",
    guides: "guide",
  },
};

/** URL alias → post_kind slug map for a brand, or null when it has no blog. */
export function kindRoutesForBrand(brand: Pick<Brand, "domain">): Record<string, string> | null {
  return KIND_ROUTES[brand.domain] ?? null;
}

/**
 * Given a brand and the first URL segment, return the post_kind slug if it
 * matches a registered alias for that brand. Otherwise null.
 */
export function resolveKindAlias(brand: Pick<Brand, "domain">, alias: string): string | null {
  return kindRoutesForBrand(brand)?.[alias] ?? null;
}

/**
 * The canonical URL alias for a post_kind on a brand: the FIRST alias listed
 * for that kind in KIND_ROUTES.
 *
 * Some brands register several aliases for one kind (veteranshomecare.ai has
 * both `/handbooks` and `/guides` for `guide`). Every alias renders the same
 * posts, so the alternates are duplicate content for search engines. Requests
 * on a non-canonical alias redirect to this one, and every generated link uses
 * it.
 */
export function canonicalAliasForKind(
  brand: Pick<Brand, "domain">,
  kindSlug: string | null | undefined
): string | null {
  if (!kindSlug) return null;
  const routes = kindRoutesForBrand(brand);
  if (!routes) return null;
  for (const [alias, kind] of Object.entries(routes)) {
    if (kind === kindSlug) return alias;
  }
  return null;
}

/** True when `alias` is the canonical alias for the kind it maps to. */
export function isCanonicalAlias(brand: Pick<Brand, "domain">, alias: string): boolean {
  const kindSlug = resolveKindAlias(brand, alias);
  if (!kindSlug) return false;
  return canonicalAliasForKind(brand, kindSlug) === alias;
}
