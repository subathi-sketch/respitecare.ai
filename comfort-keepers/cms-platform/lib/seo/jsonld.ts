import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";

/**
 * Build a Schema.org JSON-LD graph for a tenant.
 *
 * Includes Organization (always) plus LocalBusiness when address data is present.
 * Render once per page via a <script type="application/ld+json"> tag.
 */
export function buildBrandJsonLd(brand: Brand, location: Location | null): object {
  const host = location?.slug ? `${location.slug}.${brand.domain}` : brand.domain;
  const url = `https://${host}`;
  const legalName = brand.legalBusinessName || brand.displayName;

  // All physical-contact data is location-scoped. Brand-level surfaces emit no
  // phone/email/address — they aren't a single business.
  const phone = location?.phone || undefined;
  const email = location?.email || undefined;

  const street = location?.streetAddress;
  const city = location?.addressLocality;
  const region = location?.addressRegion;
  const postal = location?.postalCode;
  const country = "US";

  const organization = {
    "@type": "Organization",
    "@id": `${url}#organization`,
    name: brand.displayName,
    legalName,
    url,
    ...(email ? { email } : {}),
    ...(phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: phone,
            contactType: "customer service",
            email,
            areaServed: country,
          },
        }
      : {}),
  };

  const graph: any[] = [organization];

  if (street && city && region) {
    graph.push({
      "@type": "LocalBusiness",
      "@id": `${url}#business`,
      name: brand.displayName,
      url,
      ...(phone ? { telephone: phone } : {}),
      ...(email ? { email } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: street,
        addressLocality: city,
        addressRegion: region,
        postalCode: postal || "",
        addressCountry: country,
      },
      parentOrganization: { "@id": `${url}#organization` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
