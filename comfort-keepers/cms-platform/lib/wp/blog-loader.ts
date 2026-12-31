import { withRespiteCareSummaryEdits } from "@/lib/brands/respitecare-editorial";
import { gql } from "./client";
import { GET_BLOG_POSTS_BY_BRAND, GET_BLOG_POST_BY_SLUG } from "./queries/blog";
import { BRAND_TO_BLOG_BRAND_TERM } from "./brand-term-map";

/**
 * CMS author records sometimes still carry placeholder profile links
 * (https://example.com/team/...). Linking to them, or publishing them as
 * schema.org author URLs, hurts the page, so treat reserved example domains
 * (RFC 2606) as "no URL".
 */
function realUrlOrNull(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const host = new URL(url).hostname.toLowerCase();
    if (/(^|\.)example\.(com|org|net)$/.test(host) || host.endsWith(".example")) return null;
    return url;
  } catch {
    return null;
  }
}

export type AuthorRecord = {
  databaseId: number;
  name: string;
  slug?: string | null;
  role: string | null;
  credentials: string | null;
  bio: string | null;
  editorialUrl: string | null;
  photo: { sourceUrl: string; altText: string | null } | null;
};

export type TopicRef = { slug: string; name: string };

export type BlogPostSummary = {
  databaseId: number;
  title: string;
  slug: string;
  date: string;
  modified: string;
  kindSlug: string | null;
  dek: string | null;
  heroImage: { sourceUrl: string; altText: string | null } | null;
  readTimeMinutes: number | null;
  lastUpdatedAt: string | null;
  robots: string | null;
  brandIds: number[];
  /** Empty array = post applies to apex + every city. Non-empty = restricted to those city slugs. */
  locationSlugs: string[];
  /** blog_topic taxonomy terms attached to this post (e.g. caregiver-stories, memory-care). */
  topics: TopicRef[];
  author: AuthorRecord | null;
};

export type Faq = { question: string; answer: string };

export type BlogPostFull = BlogPostSummary & {
  body: string | null;
  faqs: Faq[];
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogImage: { sourceUrl: string; altText: string | null } | null;
  reviewer: { name: string; role: string | null; credentials: string | null } | null;
};

const WORDS_PER_MINUTE = 225;

type BlogBrandTermResp = {
  blogBrandTerm: {
    blogPosts: {
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
      nodes: any[];
    };
  } | null;
};

function calcReadingMinutes(html: string | null): number | null {
  if (!html) return null;
  const text = html.replace(/<[^>]+>/g, " ").trim();
  if (!text) return null;
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

function shapeAuthor(connection: any): AuthorRecord | null {
  const node = connection?.nodes?.[0];
  if (!node) return null;
  const d = node.authorDetails || {};
  const photoNode = d.photo?.node;
  return {
    databaseId: node.databaseId,
    name: node.title,
    slug: node.slug ?? null,
    role: d.role ?? null,
    credentials: d.credentials ?? null,
    bio: d.bio ?? null,
    editorialUrl: realUrlOrNull(d.editorialUrl),
    photo: photoNode ? { sourceUrl: photoNode.sourceUrl, altText: photoNode.altText ?? null } : null,
  };
}

function shapeReviewer(connection: any): BlogPostFull["reviewer"] {
  const node = connection?.nodes?.[0];
  if (!node) return null;
  const d = node.authorDetails || {};
  return {
    name: node.title,
    role: d.role ?? null,
    credentials: d.credentials ?? null,
  };
}

function shapeSummary(node: any): BlogPostSummary {
  const d = node.blogPostDetails || {};
  const heroNode = d.heroImage?.node;
  const brandIds: number[] = (d.brand?.nodes || []).map((b: any) => b.databaseId);
  const locationSlugs: string[] = (d.locations?.nodes || [])
    .map((n: any) => n?.slug)
    .filter((s: any): s is string => typeof s === "string" && s.length > 0);
  const topics: TopicRef[] = (node.blogTopics?.nodes || [])
    .filter((t: any) => t?.slug && t?.name)
    .map((t: any) => ({ slug: t.slug, name: t.name }));
  return {
    databaseId: node.databaseId,
    title: node.title,
    slug: node.slug,
    date: node.date,
    modified: node.modified,
    kindSlug: node.postKinds?.nodes?.[0]?.slug ?? null,
    dek: d.dek ?? null,
    heroImage: heroNode ? { sourceUrl: heroNode.sourceUrl, altText: heroNode.altText ?? null } : null,
    readTimeMinutes: d.readTimeMinutes ?? null,
    lastUpdatedAt: d.lastUpdatedAt ?? null,
    robots: d.robots ?? null,
    brandIds,
    locationSlugs,
    topics,
    author: shapeAuthor(d.author),
  };
}

/**
 * Filter rule: empty `locationSlugs` = universal (shows on apex + every city).
 * Non-empty = restricted to those subdomains only.
 *
 * Pass `subdomain: undefined` to skip location scoping entirely (returns all
 * brand posts — used by dev tooling).
 */
function matchesLocationScope(
  post: { locationSlugs: string[] },
  subdomain: string | null | undefined,
  strictLocation: boolean = false
): boolean {
  if (subdomain === undefined) return true;
  
  // If we are on a subdomain and strictLocation is requested, 
  // only return posts that EXPLICITLY include this subdomain.
  if (subdomain && strictLocation) {
    return post.locationSlugs.includes(subdomain.toLowerCase());
  }

  if (post.locationSlugs.length === 0) return true;
  if (subdomain === null) return false;
  return post.locationSlugs.includes(subdomain.toLowerCase());
}

export async function getBlogPostsForBrand(
  brandId: number,
  options: {
    kindSlug?: string;
    subdomain?: string | null;
    topicSlug?: string;
    strictLocation?: boolean;
  } = {}
): Promise<BlogPostSummary[]> {
  const termId = BRAND_TO_BLOG_BRAND_TERM[brandId];
  if (!termId) return [];
  const revalidate = process.env.NODE_ENV === "development" ? 0 : 600;
  const all: BlogPostSummary[] = [];
  let after: string | null = null;
  while (true) {
    const data: BlogBrandTermResp = await gql<BlogBrandTermResp>(
      GET_BLOG_POSTS_BY_BRAND,
      { termId: String(termId), after },
      revalidate
    );
    const conn = data.blogBrandTerm?.blogPosts;
    if (!conn) break;
    all.push(...conn.nodes.map(shapeSummary));
    if (!conn.pageInfo.hasNextPage) break;
    after = conn.pageInfo.endCursor;
  }
  const visible = brandId === 803
    ? all.filter((p) => p.slug !== "the-wednesday-i-went-back-to-the-choir").map(withRespiteCareSummaryEdits)
    : all;
  return visible.filter((p) => {
    if (options.kindSlug && p.kindSlug !== options.kindSlug) return false;
    if (!matchesLocationScope(p, options.subdomain, options.strictLocation)) return false;
    if (options.topicSlug && !p.topics.some((t) => t.slug === options.topicSlug)) {
      return false;
    }
    return true;
  });
}

/** Collect every distinct topic referenced by published posts on this brand. */
export async function getTopicsForBrand(
  brandId: number,
  options: { subdomain?: string | null } = {}
): Promise<TopicRef[]> {
  const posts = await getBlogPostsForBrand(brandId, { subdomain: options.subdomain });
  const seen = new Map<string, TopicRef>();
  for (const p of posts) {
    for (const t of p.topics) {
      if (!seen.has(t.slug)) seen.set(t.slug, t);
    }
  }
  return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getBlogPostBySlug(
  brandId: number,
  slug: string,
  options: { kindSlug?: string; subdomain?: string | null } = {}
): Promise<BlogPostFull | null> {
  if (brandId === 803 && slug === "the-wednesday-i-went-back-to-the-choir") return null;
  const data = await gql<{ blogPost: any }>(
    GET_BLOG_POST_BY_SLUG,
    { slug },
    process.env.NODE_ENV === "development" ? 0 : 600
  );
  const node = data.blogPost;
  if (!node) return null;
  const summary = shapeSummary(node);
  if (!summary.brandIds.includes(brandId)) return null;
  if (options.kindSlug && summary.kindSlug !== options.kindSlug) return null;
  if (!matchesLocationScope(summary, options.subdomain)) return null;

  const d = node.blogPostDetails || {};
  const ogNode = d.ogImage?.node;
  const body = d.body ?? null;

  const faqs: Faq[] = (d.faqs || [])
    .filter((f: any) => f && f.question && f.answer)
    .map((f: any) => ({ question: f.question, answer: f.answer }));

  return {
    ...summary,
    body,
    faqs,
    readTimeMinutes: summary.readTimeMinutes ?? calcReadingMinutes(body),
    metaTitle: d.metaTitle ?? null,
    metaDescription: d.metaDescription ?? null,
    canonicalUrl: d.canonicalUrl ?? null,
    ogImage: ogNode ? { sourceUrl: ogNode.sourceUrl, altText: ogNode.altText ?? null } : null,
    reviewer: shapeReviewer(d.reviewer),
  };
}
