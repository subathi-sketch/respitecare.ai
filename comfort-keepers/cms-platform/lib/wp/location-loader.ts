import { gql } from "./client";
import { GET_LOCATIONS_BY_BRAND } from "./queries/location";
import {
  publicLocationForBrand,
  RESPITE_CARE_DOMAIN,
  UNLISTED_RESPITE_CARE_LOCATIONS,
} from "@/lib/brands/respitecare";
import type { Brand } from "@/lib/tenant/resolve-brand";

export type Location = {
  databaseId: number;
  slug: string;
  city: string;
  state: string | null;
  phone: string | null;
  email: string | null;
  streetAddress: string | null;
  addressLocality: string | null;
  addressRegion: string | null;
  postalCode: string | null;
  externalLink: string | null;
  chatbotId: string | null;
  formData: string | null;
  privacyPolicyBodyHtml: string | null;
  termsBody: string | null;
  privacyUpdatedAt: string | null;
  termsLastUpdated: string | null;
  seoKeywords: string | null;
  metaTitlePrefix: string | null;
  brandIds: number[];
};

function shape(node: any): Location {
  const d = node.locationDetails || {};
  return {
    databaseId: node.databaseId,
    slug: node.slug,
    city: d.city ?? "",
    state: d.state ?? null,
    phone: d.phone ?? null,
    email: d.email ?? null,
    streetAddress: d.streetAddress ?? null,
    addressLocality: d.addressLocality ?? null,
    addressRegion: d.addressRegion ?? null,
    postalCode: d.postalCode ?? null,
    externalLink: d.externalLink ?? null,
    chatbotId: d.chatbotId ?? null,
    formData: d.formData ?? null,
    privacyPolicyBodyHtml: d.privacyPolicyBodyHtml ?? null,
    termsBody: d.termsBody ?? null,
    privacyUpdatedAt: d.privacyUpdatedAt ?? null,
    termsLastUpdated: d.termsLastUpdated ?? null,
    seoKeywords: d.seoKeywords ?? null,
    metaTitlePrefix: d.metaTitlePrefix ?? null,
    brandIds: (d.brand?.nodes || []).map((b: any) => b.databaseId),
  };
}

let cache: { fetchedAt: number; locations: Location[] } | null = null;
const CACHE_TTL_MS = 60_000;

async function fetchAllLocations(): Promise<Location[]> {
  const now = Date.now();
  if (cache && now - cache.fetchedAt < CACHE_TTL_MS) return cache.locations;
  const data = await gql<{ locations: { nodes: any[] } }>(GET_LOCATIONS_BY_BRAND);
  const locations = (data.locations.nodes || []).map(shape);
  cache = { fetchedAt: now, locations };
  return locations;
}

/**
 * Resolve a Location by its slug (subdomain), brand-agnostic.
 *
 * In the multi-brand model, every brand domain (trustedcomfortcare.com,
 * trustedhomecare.us, trustedrespitecare.com, etc.) shares the same set of
 * franchise-office Locations and uses them as city subdomains. So
 * `memphis.trustedcomfortcare.com` and `memphis.trustedhomecare.us` both
 * resolve to the same Memphis Location record — that's how each brand
 * routes leads to the same franchise owner.
 *
 * The `brandId` parameter is accepted for backward compatibility with
 * callers that haven't been updated yet, but it is intentionally ignored
 * when matching. If you need to scope a Location to one specific brand
 * for some reason in the future, do that filtering at the call site.
 */
export async function resolveLocation(
  _brandId: number,
  subdomain: string | null
): Promise<Location | null> {
  if (!subdomain) return null;
  const locations = await fetchAllLocations();
  return (
    locations.find((l) => l.slug.toLowerCase() === subdomain.toLowerCase()) || null
  );
}

/**
 * All published Locations. The `_brandId` arg is kept for backward
 * compatibility but ignored — every brand surfaces every Location.
 */
export async function getLocationsForBrand(_brandId: number): Promise<Location[]> {
  return await fetchAllLocations();
}

export async function getPublicLocationsForBrand(
  brand: Pick<Brand, "databaseId" | "domain">,
): Promise<Location[]> {
  const locations = await getLocationsForBrand(brand.databaseId);
  if (brand.domain !== RESPITE_CARE_DOMAIN) return locations;

  return locations
    .filter((location) => !UNLISTED_RESPITE_CARE_LOCATIONS.has(location.slug))
    .map((location) => publicLocationForBrand(brand.domain, location));
}
