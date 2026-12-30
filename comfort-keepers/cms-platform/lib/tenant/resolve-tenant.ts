import { cache } from "react";
import { resolveBrand, type Brand, type ParsedHost } from "./resolve-brand";
import { resolveLocation, type Location } from "@/lib/wp/location-loader";
import { publicLocationForBrand, RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export type Tenant = {
  brand: Brand;
  subdomain: string | null;
  location: Location | null;
};

/**
 * Resolve the request to a brand + optional location.
 *
 * - apex (respitecare.ai) → { brand, subdomain: null, location: null }
 * - city subdomain (memphis.respitecare.ai) and matching Location record →
 *   { brand, subdomain: "memphis", location: <Memphis> }
 * - city subdomain that doesn't match a Location → returns null (treat as 404)
 * - unknown root domain → returns null
 */
export const resolveTenant = cache(async (): Promise<Tenant | null> => {
  const parsed = await resolveBrand();
  if (!parsed) return null;
  const { brand, subdomain } = parsed;


  if (!subdomain) {
    return { brand, subdomain: null, location: null };
  }
  if (brand.domain === RESPITE_CARE_DOMAIN) return null;

  const location = await resolveLocation(brand.databaseId, subdomain);
  if (!location) {
    return null;
  }

  return { brand, subdomain, location: publicLocationForBrand(brand.domain, location) };
});

export type { Brand, Location, ParsedHost };
