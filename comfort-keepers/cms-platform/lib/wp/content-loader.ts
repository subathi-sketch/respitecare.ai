import { gql } from "./client";
import { GET_SERVICES, GET_TESTIMONIALS, GET_FAQS } from "./queries/content";
import { resolveTenant } from "../tenant/resolve-tenant";

export type ServiceCard = {
  databaseId: number;
  title: string;
  slug: string;
  icon: string | null;
  summary: string | null;
  features: string[];
  displayOrder: number;
};

export type TestimonialCard = {
  databaseId: number;
  quote: string;
  authorName: string;
  authorRole: string | null;
  city: string | null;
  displayOrder: number;
};

export type FaqCard = {
  databaseId: number;
  question: string;
  answer: string;
  displayOrder: number;
  locationSlugs: string[];
};

const REVALIDATE = process.env.NODE_ENV === "development" ? 0 : 600;

/**
 * Convert kebab-case (CMS-friendly) icon names to lucide's PascalCase.
 *   "home-heart" → "HomeHeart"
 *   "life-buoy"  → "LifeBuoy"
 *   "sun"        → "Sun"
 */
function normalizeIcon(name: string | null): string | null {
  if (!name) return null;
  return name
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

const sortByOrder = <T extends { displayOrder: number }>(arr: T[]): T[] =>
  arr.slice().sort((a, b) => a.displayOrder - b.displayOrder);

const hasBrandId = (connection: any, brandId: number): boolean => {
  if (!connection?.nodes) return false;
  return connection.nodes.some((node: any) => node.databaseId === brandId);
};

export async function getServicesForBrand(brandId: number): Promise<ServiceCard[]> {
  const data = await gql<{ services: { nodes: any[] } }>(GET_SERVICES, {}, REVALIDATE);
  const cards = (data.services.nodes || [])
    .filter((n) => hasBrandId(n.serviceDetails?.brand, brandId))
    .map<ServiceCard>((n) => {
      const d = n.serviceDetails || {};
      return {
        databaseId: n.databaseId,
        title: n.title,
        slug: n.slug,
        icon: normalizeIcon(d.icon ?? null),
        summary: d.summary ?? null,
        features: (d.features || [])
          .map((f: any) => f?.text)
          .filter((t: any): t is string => typeof t === "string" && t.length > 0),
        displayOrder: typeof d.displayOrder === "number" ? d.displayOrder : 999,
      };
    });
  return sortByOrder(cards);
}

export async function getTestimonialsForBrand(_brandId: number): Promise<TestimonialCard[]> {
  const data = await gql<{ testimonials: { nodes: any[] } }>(GET_TESTIMONIALS, {}, REVALIDATE);
  const cards = (data.testimonials.nodes || [])
    .map<TestimonialCard>((n) => {
      const d = n.testimonialDetails || {};
      return {
        databaseId: n.databaseId,
        quote: d.quote ?? "",
        authorName: d.authorName ?? n.title,
        authorRole: d.authorRole ?? null,
        city: d.location ?? null,
        displayOrder: typeof d.displayOrder === "number" ? d.displayOrder : 999,
      };
    })
    .filter((c) => c.quote.length > 0);
  return sortByOrder(cards);
}

export async function getFaqsForBrand(
  brandId: number,
  subdomain?: string | null
): Promise<FaqCard[]> {
  const data = await gql<{ faqs: { nodes: any[] } }>(GET_FAQS, {}, REVALIDATE);

  let activeSubdomain: string | null | undefined = subdomain;
  if (activeSubdomain === undefined) {
    try {
      const tenant = await resolveTenant();
      activeSubdomain = tenant?.subdomain ?? null;
    } catch {
      activeSubdomain = null;
    }
  }

  const cards = (data.faqs.nodes || [])
    .filter((n) => hasBrandId(n.faqDetails?.brand, brandId))
    .map<FaqCard>((n) => {
      const d = n.faqDetails || {};
      const locationSlugs: string[] = (d.locations?.nodes || [])
        .map((loc: any) => loc?.slug)
        .filter((s: any): s is string => typeof s === "string" && s.length > 0);
      return {
        databaseId: n.databaseId,
        question: d.question ?? n.title,
        answer: d.answer ?? "",
        displayOrder: typeof d.displayOrder === "number" ? d.displayOrder : 999,
        locationSlugs,
      };
    })
    .filter((f) => {
      if (f.answer.length === 0) return false;
      if (activeSubdomain !== undefined) {
        if (f.locationSlugs.length === 0) return true;
        if (activeSubdomain === null) return false;
        return f.locationSlugs.includes(activeSubdomain.toLowerCase());
      }
      return true;
    });
  return sortByOrder(cards);
}
