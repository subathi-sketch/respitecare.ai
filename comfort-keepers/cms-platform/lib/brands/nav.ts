import type { Brand } from "@/lib/tenant/resolve-brand";
import { kindRoutesForBrand } from "./routes";

export type SiteNavLink = { label: string; href: string; kindSlug?: string };

/**
 * Preferred order for a brand's blog sections in site chrome. Brands that
 * expose several aliases for the same post_kind (e.g. veteranshomecare has both
 * handbooks and guides → guide) get one link per kind, picked in this order.
 */
const ALIAS_ORDER = [
  "caregivers",
  "handbooks",
  "stories",
  "guides",
  "articles",
  "news",
  "resources",
];

function labelForAlias(alias: string): string {
  return alias.charAt(0).toUpperCase() + alias.slice(1);
}

/**
 * The blog sections a brand actually serves, resolved from the single source of
 * truth in lib/brands/routes.ts. Empty for brands without a blog.
 */
export function blogNavLinks(brand: Pick<Brand, "domain">): SiteNavLink[] {
  const routes = kindRoutesForBrand(brand);
  if (!routes) return [];

  const aliases = Object.keys(routes).sort((a, b) => {
    const ai = ALIAS_ORDER.indexOf(a);
    const bi = ALIAS_ORDER.indexOf(b);
    if (ai === -1 && bi === -1) return a.localeCompare(b);
    if (ai === -1) return 1;
    if (bi === -1) return -1;
    return ai - bi;
  });

  const byKind = new Map<string, SiteNavLink>();
  for (const alias of aliases) {
    const kindSlug = routes[alias];
    if (byKind.has(kindSlug)) continue;
    byKind.set(kindSlug, {
      label: labelForAlias(alias),
      href: `/${alias}`,
      kindSlug,
    });
  }
  return [...byKind.values()];
}
