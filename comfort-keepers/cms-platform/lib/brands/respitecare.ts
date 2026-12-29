import type { Location } from "@/lib/wp/location-loader";

export const RESPITE_CARE_DOMAIN = "respitecare.ai";

// Keep these out of the public directory until their RespiteCare domains are mapped.
export const UNLISTED_RESPITE_CARE_LOCATIONS = new Set(["abilene", "cary", "seattle"]);

const PLACEHOLDER_PHONES = new Set(["3255550218", "3361234567", "8599876543"]);

// Published Comfort Keepers office lines, used when WordPress has a placeholder.
const OFFICE_PHONE_FALLBACKS: Readonly<Record<string, string>> = {
  abilene: "(325) 240-4222",
  greensboro: "(336) 664-5787",
  lexington: "(859) 224-1124",
};

export function publicContactPhone(domain: string, phone: string | null): string | null {
  if (domain !== RESPITE_CARE_DOMAIN || !phone) return phone;

  const digits = phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  if (/^\d{3}55501\d{2}$/.test(digits) || PLACEHOLDER_PHONES.has(digits)) {
    return null;
  }
  return phone;
}

// These office addresses have been checked against the corresponding office contact pages.
// Apply the correction only while WordPress still has the same street address.
const OFFICE_ADDRESSES: Record<string, { streetAddress: string; postalCode: string }> = {
  abilene: { streetAddress: "1181 Lytle Way Suite D", postalCode: "79602" },
  greensboro: { streetAddress: "1932 Fleming Rd", postalCode: "27410" },
};

export function publicLocationForBrand(domain: string, location: Location): Location {
  if (domain !== RESPITE_CARE_DOMAIN) return location;
  const officeAddress = OFFICE_ADDRESSES[location.slug];
  const matchesOffice = officeAddress &&
    location.streetAddress?.toLowerCase().startsWith(officeAddress.streetAddress.toLowerCase());
  return {
    ...location,
    ...(matchesOffice ? officeAddress : {}),
    phone: publicContactPhone(domain, location.phone) ?? OFFICE_PHONE_FALLBACKS[location.slug] ?? null,
  };
}

export function hasUnverifiedAvailability(text: string): boolean {
  return /\b(?:within (?:\d+\s+)?hours|24\s*\/\s*7|round[- ]the[- ]clock)\b/i.test(text);
}
