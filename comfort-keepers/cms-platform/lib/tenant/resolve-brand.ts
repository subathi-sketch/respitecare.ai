import { gql, firstOf } from "../wp/client";
import { GET_BRAND_BY_DOMAIN } from "../wp/queries/brand";
import { applyDevHostSwap } from "./dev-hosts";
import { publicContactPhone } from "@/lib/brands/respitecare";

export type ButtonVariant = {
  variantName: string;
  bg: string | null;
  textColor: string | null;
  hoverBg: string | null;
};

export type MenuItem = { label: string; url: string; target: "_self" | "_blank" };
export type MenuRecord = { databaseId: number; title: string; items: MenuItem[] };

export type SmsCompliance = {
  programName: string | null;
  useCase: string | null;
  frequency: string | null;
  optInMethod: "web_form" | "offline" | "both" | null;
  offlineFlow: string | null;
  sampleMessages: string[];
};

export type Brand = {
  databaseId: number;
  title: string;
  domain: string;
  displayName: string;
  legalBusinessName: string | null;
  tagline: string | null;
  contactPhone: string | null;
  contactEmail: string | null;
  supportEmail: string | null;
  address: {
    street: string | null;
    city: string | null;
    region: string | null;
    postal: string | null;
    country: string | null;
  };
  colors: {
    primary: string | null;
    primaryFg: string | null;
    accent: string | null;
    background: string | null;
    surface: string | null;
    surfaceMuted: string | null;
    text: string | null;
    textMuted: string | null;
    border: string | null;
  };
  fonts: { display: string | null; body: string | null };
  headingSizes: {
    display: number | null;
    h1: number | null;
    h2: number | null;
    h3: number | null;
    h4: number | null;
  };
  bodySizes: { lg: number | null; md: number | null; sm: number | null };
  space: {
    xs: number | null; sm: number | null; md: number | null;
    lg: number | null; xl: number | null; xxl: number | null;
  };
  radii: { sm: number | null; md: number | null; lg: number | null };
  containerLg: number | null;
  buttonVariants: ButtonVariant[];
  headerMenu: MenuRecord | null;
  footerMenu: MenuRecord | null;
  sms: SmsCompliance;
  legal: {
    privacyBody: string | null;
    privacyUpdatedAt: string | null;
    termsBody: string | null;
    termsUpdatedAt: string | null;
  };
  /** Brand-supplied third-party form embed HTML for /contact. */
  contactFormEmbed: string | null;
  logo: string | null;
  logoDark: string | null;
  favicon: string | null;
  ogImage: string | null;
};

function cleanHost(host: string): string {
  const stripped = host.replace(/^www\./, "").split(":")[0].toLowerCase();
  if (process.env.VERCEL === "1" && [
    "respitecare-ai.vercel.app",
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ].includes(stripped)) {
    return "respitecare.ai";
  }
  if (process.env.NODE_ENV === "development") {
    return applyDevHostSwap(stripped);
  }
  return stripped;
}

function shapeMenu(connection: any): MenuRecord | null {
  const node = connection?.nodes?.[0];
  if (!node) return null;
  return {
    databaseId: node.databaseId,
    title: node.title,
    items: (node.menuDetails?.items || []).map((i: any) => ({
      label: i.label,
      url: i.url,
      target: (firstOf<string>(i.target) === "_blank" ? "_blank" : "_self") as "_self" | "_blank",
    })),
  };
}

function shapeBrand(node: any): Brand {
  const d = node.brandDetails;
  const optInRaw = firstOf<string>(d.smsOptInMethod);
  const optIn = (optInRaw === "web_form" || optInRaw === "offline" || optInRaw === "both")
    ? (optInRaw as "web_form" | "offline" | "both")
    : null;
  return {
    databaseId: node.databaseId,
    title: node.title,
    domain: d.domain,
    displayName: d.displayName,
    legalBusinessName: d.legalBusinessName ?? null,
    tagline: d.tagline,
    contactPhone: publicContactPhone(d.domain, d.contactPhone ?? null),
    contactEmail: d.contactEmail,
    supportEmail: d.supportEmail ?? null,
    address: {
      street: d.addressStreet ?? null,
      city: d.addressCity ?? null,
      region: d.addressRegion ?? null,
      postal: d.addressPostal ?? null,
      country: d.addressCountry ?? null,
    },
    colors: {
      primary: d.colorPrimary,
      primaryFg: d.colorPrimaryFg,
      accent: d.colorAccent,
      background: d.colorBackground,
      surface: d.colorSurface,
      surfaceMuted: d.colorSurfaceMuted,
      text: d.colorText,
      textMuted: d.colorTextMuted,
      border: d.colorBorder,
    },
    fonts: { display: d.fontDisplay, body: d.fontBody },
    headingSizes: {
      display: d.hDisplaySize,
      h1: d.h1Size,
      h2: d.h2Size,
      h3: d.h3Size,
      h4: d.h4Size,
    },
    bodySizes: { lg: d.bodyLg, md: d.bodyMd, sm: d.bodySm },
    space: {
      xs: d.spaceXs, sm: d.spaceSm, md: d.spaceMd,
      lg: d.spaceLg, xl: d.spaceXl, xxl: d.space2xl,
    },
    radii: { sm: d.radiusSm, md: d.radiusMd, lg: d.radiusLg },
    containerLg: d.containerLg,
    buttonVariants: (d.buttonVariants || []).map((v: any) => ({
      variantName: firstOf<string>(v.variantName) || "",
      bg: v.bg,
      textColor: v.textColor,
      hoverBg: v.hoverBg,
    })),
    headerMenu: shapeMenu(d.headerMenu),
    footerMenu: shapeMenu(d.footerMenu),
    sms: {
      programName: d.smsProgramName ?? null,
      useCase: d.smsUseCase ?? null,
      frequency: d.smsFrequency ?? null,
      optInMethod: optIn,
      offlineFlow: d.smsOfflineFlow ?? null,
      sampleMessages: (d.smsSampleMessages || [])
        .map((s: any) => s?.text)
        .filter((t: any): t is string => typeof t === "string" && t.length > 0),
    },
    legal: {
      privacyBody: d.privacyPolicyBody ?? null,
      privacyUpdatedAt: d.privacyUpdatedAt ?? null,
      termsBody: d.termsBody ?? null,
      termsUpdatedAt: d.termsUpdatedAt ?? null,
    },
    contactFormEmbed: d.contactFormEmbed ?? null,
    logo: d.logo?.node?.sourceUrl ?? null,
    logoDark: d.logoDark?.node?.sourceUrl ?? null,
    favicon: d.favicon?.node?.sourceUrl ?? null,
    ogImage: d.ogImageDefault?.node?.sourceUrl ?? null,
  };
}

let brandCache: { fetchedAt: number; brands: Brand[] } | null = null;
const CACHE_TTL_MS = 60_000;

async function fetchAllBrands(): Promise<Brand[]> {
  const now = Date.now();
  if (brandCache && now - brandCache.fetchedAt < CACHE_TTL_MS) {
    return brandCache.brands;
  }
  const data = await gql<{ brands: { nodes: any[] } }>(GET_BRAND_BY_DOMAIN);
  const brands = (data.brands.nodes || []).map(shapeBrand);
  brandCache = { fetchedAt: now, brands };
  return brands;
}

export type ParsedHost = {
  /** The subdomain extracted from the host, e.g. "memphis" for memphis.respitecare.ai. */
  subdomain: string | null;
  /** The matched Brand for the host's root domain. */
  brand: Brand;
};

/**
 * Resolve the request to a brand and (optionally) a subdomain.
 *
 * Matches the host against every known Brand.domain in two ways:
 *   1. Exact match → no subdomain.
 *   2. Suffix match (`<sub>.<brandDomain>`) → subdomain = `<sub>`.
 *
 * Subdomains with dots (e.g. a.b.respitecare.ai) are rejected.
 */
export async function resolveBrand(): Promise<ParsedHost | null> {
  if (typeof window !== "undefined") return null;
  const { headers } = eval("require")("next/headers");
  const headersList = await headers();
  const rawHost = headersList.get("x-forwarded-host") || headersList.get("host");
  if (!rawHost) return null;
  const host = cleanHost(rawHost);

  const brands = await fetchAllBrands();

  // 1) Exact match (apex domain)
  const apex = brands.find((b) => b.domain.toLowerCase() === host);
  if (apex) return { subdomain: null, brand: apex };

  // 2) Subdomain match — host ends with `.<brandDomain>`
  for (const b of brands) {
    const dom = b.domain.toLowerCase();
    if (host.endsWith("." + dom)) {
      const sub = host.slice(0, -1 - dom.length);
      if (sub && !sub.includes(".")) {
        return { subdomain: sub, brand: b };
      }
    }
  }

  return null;
}
