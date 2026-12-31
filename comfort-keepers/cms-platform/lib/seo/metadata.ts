import type { Metadata } from "next";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

/**
 * Short, keyword-shaped service phrases for the eight public brands. The home
 * page title is `${displayName} | ${phrase}`, so the phrase must not repeat the
 * brand words. Unknown domains fall back to the first sentence of the tagline.
 */
const HOME_TITLE_PHRASES: Record<string, string> = {
  "comfortcare.ai": "Specialized Palliative & In-Home Support",
  "veteranshomecare.ai": "Home Care & VA Benefits Support",
  "veteranscareservices.com": "Home Care & VA Benefits Support",
  "trustedmemorycare.com": "Dementia & Memory Care at Home",
  "24homecarenearme.com": "Round-the-Clock Senior Care at Home",
  "eldercareservicesnearme.com": "In-Home Help for Families Near You",
  "seniorcompanioncarenearme.com": "Visits, Rides & Companionship",
  "trustedseniorcarenearme.com": "Vetted In-Home Senior Caregivers",
};

const MIN_DESCRIPTION = 70;
const MAX_DESCRIPTION = 160;

function collapseWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/**
 * The brand name as it should read in a `<title>`.
 *
 * CMS display names occasionally carry trailing punctuation ("Respite Care."),
 * which produced "Respite Care.. | RespiteCare.ai | Respite Care." once the
 * layout template and page strings were combined.
 */
export function brandTitleName(brand: Pick<Brand, "displayName">): string {
  const cleaned = collapseWhitespace(brand.displayName)
    .replace(/[\s.,;:!|–—-]+$/u, "")
    .trim();
  return cleaned || collapseWhitespace(brand.displayName);
}

/** Shape used to decide whether a CMS title already names the brand. */
/**
 * True when a CMS-supplied title already contains the brand name or domain
 * (case-insensitive, punctuation-insensitive), e.g. "... | RespiteCare.ai".
 * Those titles use `title: { absolute }` so the layout template does not
 * repeat the brand.
 */
export function titleMentionsBrand(
  brand: Pick<Brand, "displayName" | "domain">,
  title: string
): boolean {
  if (!title) return false;
  const candidates = [
    brandTitleName(brand),
    brand.displayName,
    brand.domain.split(".")[0],
  ];
  return candidates.some((candidate) => {
    const words = candidate.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    if (words.join("").length < 5) return false;
    // Words may be separated by spaces/hyphens or run together ("RespiteCare"),
    // and the match must end on a word boundary so "Trusted Senior Caregiver"
    // does not count as naming "Trusted Senior Care". A domain stem matches
    // "RespiteCare.ai" / "VeteransHomeCare.com".
    const pattern = new RegExp(
      `(?<![a-z0-9])${words.join("[\\s\\-]*")}(?![a-z0-9])`,
      "i"
    );
    return pattern.test(title);
  });
}

/** Trim a description to `max` characters on a word boundary. */
export function clampDescription(text: string, max = MAX_DESCRIPTION): string {
  const value = collapseWhitespace(text);
  if (value.length <= max) return value;
  const slice = value.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = (lastSpace > 40 ? slice.slice(0, lastSpace) : slice).replace(
    /[\s,;:–—-]+$/u,
    ""
  );
  return `${cut}…`;
}

/**
 * Guarantee a usable meta description: pads anything under 70 characters with a
 * brand + service sentence and trims anything over 160 on a word boundary.
 */
export function ensureDescription(
  brand: Pick<Brand, "displayName">,
  raw: string | null | undefined
): string {
  const value = collapseWhitespace(raw || "");
  if (value.length >= MIN_DESCRIPTION) return clampDescription(value);
  const name = brandTitleName(brand);
  const filler = `Get practical in-home care guidance and local support from ${name}.`;
  return clampDescription(value ? `${value} ${filler}` : filler);
}

function fallbackHomePhrase(brand: Pick<Brand, "displayName" | "tagline">): string {
  const tagline = collapseWhitespace(brand.tagline || "");
  const first = tagline.split(/[.:—–|]/)[0]?.trim();
  if (first && first.length >= 12 && first.length <= 45) return first;
  return "Compassionate In-Home Care for Families";
}

/**
 * Keyword-rich home page title, used with `title: { absolute }` so the layout
 * template does not append the brand a second time. Built from the brand name
 * plus a primary service phrase: "Comfort Care | Specialized Palliative &
 * In-Home Support".
 */
export function homeTitle(
  brand: Pick<Brand, "displayName" | "domain" | "tagline">,
  cityLabel?: string | null,
  region?: string | null,
): string {
  if (brand.domain === RESPITE_CARE_DOMAIN) {
    return cityLabel
      ? `Respite Care in ${[cityLabel, region].filter(Boolean).join(", ")}`
      : "What is respite care? A guide for family caregivers";
  }
  const name = brandTitleName(brand);
  const phrase =
    HOME_TITLE_PHRASES[brand.domain.toLowerCase()] ?? fallbackHomePhrase(brand);
  return cityLabel ? `${phrase} in ${cityLabel} | ${name}` : `${name} | ${phrase}`;
}

/**
 * Home page meta description. Short taglines get a care-advisor CTA so the
 * snippet lands in the 120–160 character range instead of reading like a stub.
 */
export function homeDescription(
  brand: Pick<Brand, "displayName" | "domain" | "tagline">,
  cityLabel?: string | null
): string {
  if (brand.domain === RESPITE_CARE_DOMAIN) {
    return "Where can someone stay while you take a break from caregiving? Compare options at home and away, plan a visit and find local support in the U.S.";
  }
  const name = brandTitleName(brand);
  const base = collapseWhitespace(
    brand.tagline ||
      `${name} provides compassionate in-home care for older adults and the families who love them.`
  );
  const baseSentence = /[.!?]$/.test(base) ? base : `${base}.`;
  const cta = cityLabel
    ? `Talk with a local care advisor in ${cityLabel} today.`
    : "Talk with a local care advisor about your family's needs today.";
  const combined = baseSentence.length < 120 ? `${baseSentence} ${cta}` : baseSentence;
  return clampDescription(combined);
}

/**
 * Build a complete metadata object for a tenant-aware route.
 *
 * Covers basic SEO (title, description, robots) plus advanced SEO:
 *   - canonical URL per page (https://<brand.domain>/<path>)
 *   - Open Graph (og:title, og:description, og:type, og:url, og:site_name)
 *   - Twitter card
 *   - applicationName, generator hint suppression
 *
 * Use from each route's generateMetadata().
 */
export function buildMetadata(args: {
  brand: Brand;
  location?: Location | null;
  path: string;
  title: string;
  description: string;
  /** Use the title verbatim instead of letting the layout template append the brand. */
  titleAbsolute?: boolean;
  type?: "website" | "article";
  noindex?: boolean;
  /** If true, the canonical URL will always point to the apex domain regardless of current subdomain. */
  forceApexCanonical?: boolean;
}): Metadata {
  const { brand, location, path, title, type = "website", noindex } = args;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  // If location is null/absent, we are at apex. 
  // If location is provided, we are at city subdomain.
  const host = location?.slug
    ? `${location.slug}.${brand.domain}`
    : brand.domain;

  const url = `https://${host}${normalizedPath === "/" ? "" : normalizedPath}`;

  // Canonical URL: If we explicitly want apex (for universal posts), ignore location host.
  const canonicalUrl = args.forceApexCanonical
    ? `https://${brand.domain}${normalizedPath === "/" ? "" : normalizedPath}`
    : url;

  const siteName = brand.domain === RESPITE_CARE_DOMAIN ? "Respite care resources" : brandTitleName(brand);
  const description = brand.domain === RESPITE_CARE_DOMAIN
    ? collapseWhitespace(args.description)
    : ensureDescription(brand, args.description);
  // Open Graph and Twitter titles do not go through the layout's title
  // template, so compose the full title here.
  const socialTitle = args.titleAbsolute || brand.domain === RESPITE_CARE_DOMAIN
    ? title
    : `${title} | ${siteName}`;

  return {
    metadataBase: new URL(`https://${host}`),
    title: args.titleAbsolute || brand.domain === RESPITE_CARE_DOMAIN ? { absolute: title } : title,
    description,
    applicationName: siteName,
    robots: noindex ? "noindex,follow" : "index,follow",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      url,
      title: socialTitle,
      description,
      siteName,
      locale: "en_US",
      ...(brand.domain === RESPITE_CARE_DOMAIN && { images: ["/assets/respite-stock-home-800.webp"] }),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
