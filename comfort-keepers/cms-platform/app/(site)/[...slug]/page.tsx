import { notFound, permanentRedirect } from "next/navigation";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";
import { RESPITE_OPTIONAL_REFERENCE_SLUG, withRespiteCareEditorialEdits } from "@/lib/brands/respitecare-editorial";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { resolveKindAlias, templatesForBrand } from "@/lib/brands/registry";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import {
  getBlogPostsForBrand,
  getBlogPostBySlug,
  getTopicsForBrand,
} from "@/lib/wp/blog-loader";
import { rewriteInternalLinks } from "@/lib/blog/rewrite-internal-links";
import { BlogList as DefaultBlogList } from "@/components/blog/blog-list";
import { BlogPost as DefaultBlogPost } from "@/components/blog/blog-post";

type Params = { slug: string[] };
type Search = { topic?: string };

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

import { buildMetadata, brandTitleName, titleMentionsBrand } from "@/lib/seo/metadata";

export async function generateMetadata({ params, searchParams }: { params: Promise<Params>; searchParams: Promise<Search> }): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };

  const [aliasSegment, slugSegment] = slug;
  const kindSlug = resolveKindAlias(tenant.brand, aliasSegment);
  if (!kindSlug) return { title: "Not found", robots: "noindex,nofollow" };

  const brandName = brandTitleName(tenant.brand);

  if (!slugSegment) {
    const description =
      kindSlug === "guide"
        ? `In-depth handbooks from ${brandName}: step-by-step guides, checklists and expert advice for families caring for an older adult at home.`
        : `Caregiver stories and practical advice from ${brandName}: real family experiences, expert guidance and resources for caring for an older adult at home.`;
    return buildMetadata({
      brand: tenant.brand,
      location: tenant.location,
      path: `/${aliasSegment}`,
      // The layout template appends "| Brand".
      title: tenant.brand.domain === RESPITE_CARE_DOMAIN ? (kindSlug === "guide" ? "Respite care guides" : "Caregiver stories") : titleCase(aliasSegment),
      noindex: tenant.brand.domain === RESPITE_CARE_DOMAIN && Boolean((await searchParams).topic),
      description: tenant.brand.domain === RESPITE_CARE_DOMAIN ? (kindSlug === "guide" ? "Compare respite settings and plan a first visit." : "Explore family perspectives on sharing care and planning a break.") : description,
    });
  }

  // A slug requested under the wrong kind is redirected by the page component.
  // Returning "Not found" metadata here is harmless (redirects have no body),
  // so no cross-kind lookup is repeated in this pass.
  const cmsPost = await getBlogPostBySlug(tenant.brand.databaseId, slugSegment, {
    kindSlug,
    subdomain: tenant.subdomain,
  });
  if (!cmsPost) return { title: "Not found", robots: "noindex,nofollow" };
  const post = tenant.brand.domain === RESPITE_CARE_DOMAIN ? withRespiteCareEditorialEdits(cmsPost) : cmsPost;

  const postTitle = post.metaTitle || post.title;
  // CMS meta titles frequently already carry the brand or domain
  // ("... | RespiteCare.ai"); those must not get a second brand suffix.
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: `/${aliasSegment}/${post.slug}`,
    title: postTitle,
    titleAbsolute: titleMentionsBrand(tenant.brand, postTitle),
    description: post.metaDescription || post.dek || "",
    forceApexCanonical: post.locationSlugs.length === 0, // Universal posts point to Apex
    type: "article",
    noindex: /\b(?:noindex|none)\b/i.test(post.robots ?? ""),
  });
}

export default async function CatchAll({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<Search>;
}) {
  const { slug } = await params;
  if (slug.length === 0 || slug.length > 2) notFound();

  const tenant = await resolveTenant();
  if (!tenant) notFound();

  const [aliasSegment, slugSegment] = slug;
  const kindSlug = resolveKindAlias(tenant.brand, aliasSegment);
  if (!kindSlug) notFound();

  // Duplicate aliases (e.g. /guides and /handbooks for the same kind) render
  // identical pages. Send every non-canonical alias to the canonical one so
  // crawlers only ever index one URL per post.
  const canonicalAlias = canonicalAliasForKind(tenant.brand, kindSlug);
  const pageKindAlias = canonicalAlias ?? aliasSegment;
  if (canonicalAlias && canonicalAlias !== aliasSegment) {
    const query = slugSegment ? "" : await topicQuery(searchParams);
    permanentRedirect(
      `/${canonicalAlias}${slugSegment ? `/${slugSegment}` : ""}${query}`
    );
  }

  const templates = templatesForBrand(tenant.brand);

  if (slug.length === 1) {
    const { topic: activeTopicSlug } = await searchParams;
    const [allPosts, topics] = await Promise.all([
      getBlogPostsForBrand(tenant.brand.databaseId, {
        kindSlug,
        subdomain: tenant.subdomain,
        topicSlug: tenant.brand.domain === RESPITE_CARE_DOMAIN ? undefined : activeTopicSlug,
      }),
      getTopicsForBrand(tenant.brand.databaseId, { subdomain: tenant.subdomain }),
    ]);
    const isRespite = tenant.brand.domain === RESPITE_CARE_DOMAIN;
    const matches = new Set(allPosts.flatMap((post) => post.topics.map((topic) => topic.slug)));
    const posts = isRespite && activeTopicSlug
      ? allPosts.filter((post) => post.topics.some((topic) => topic.slug === activeTopicSlug))
      : allPosts;
    const fallbackPosts = isRespite && !posts.length && activeTopicSlug !== "memory-care"
      ? allPosts.slice(0, 3) : undefined;
    const ListComp = templates?.BlogList ?? DefaultBlogList;
    return (
      <ListComp
        brand={tenant.brand}
        location={tenant.location}
        kindAlias={pageKindAlias}
        kindSlug={kindSlug}
        posts={posts}
        fallbackPosts={fallbackPosts}
        availableTopics={isRespite ? topics.filter((topic) => matches.has(topic.slug)) : topics}
        activeTopicSlug={activeTopicSlug ?? null}
      />
    );
  }

  const allBrandPosts = await getBlogPostsForBrand(tenant.brand.databaseId, {
    subdomain: tenant.subdomain,
  });

  let post = await getBlogPostBySlug(tenant.brand.databaseId, slugSegment, {
    kindSlug,
    subdomain: tenant.subdomain,
  });

  // The slug may belong to another kind on this brand (bodies and old links
  // sometimes point at the wrong alias). Redirect to where it actually lives
  // instead of 404-ing, then fall through to notFound().
  if (!post) {
    const match = allBrandPosts.find((p) => p.slug === slugSegment);
    if (match?.kindSlug) {
      const target = canonicalAliasForKind(tenant.brand, match.kindSlug);
      if (target) permanentRedirect(`/${target}/${match.slug}`);
    }
    notFound();
  }

  if (tenant.brand.domain === RESPITE_CARE_DOMAIN) {
    post = withRespiteCareEditorialEdits(post);
  }

  // Repoint body links at pages this brand actually serves: wrong-alias links
  // become the canonical alias, and links to posts that do not exist are
  // unwrapped so the body never emits a 404.
  const bodyWithWorkingLinks = rewriteInternalLinks(post.body, {
    brand: tenant.brand,
    posts: allBrandPosts,
  });
  post = { ...post, body: bodyWithWorkingLinks };

  // Topic-based related-posts: prefer posts sharing >=1 topic, fall back to
  // same-kind if there aren't enough topic matches. Always brand+subdomain scoped.
  const postTopicSlugs = new Set(post.topics.map((t) => t.slug));
  const sharingTopic = allBrandPosts
    .filter((p) => p.databaseId !== post.databaseId)
    .map((p) => ({
      p,
      overlap: p.topics.filter((t) => postTopicSlugs.has(t.slug)).length,
    }))
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .map((x) => x.p);

  const sameKindFallback = allBrandPosts.filter(
    (p) => p.databaseId !== post.databaseId && p.kindSlug === kindSlug && !sharingTopic.some((s) => s.databaseId === p.databaseId)
  );

  const anyOtherFallback = allBrandPosts.filter(
    (p) => p.databaseId !== post.databaseId && !sharingTopic.some((s) => s.databaseId === p.databaseId) && !sameKindFallback.some((s) => s.databaseId === p.databaseId)
  );

  const related = [...sharingTopic, ...sameKindFallback, ...anyOtherFallback]
    .filter((p) => tenant.brand.domain !== RESPITE_CARE_DOMAIN || p.slug !== RESPITE_OPTIONAL_REFERENCE_SLUG)
    .slice(0, 3);

  const PostComp = templates?.BlogPost ?? DefaultBlogPost;
  return (
    <PostComp
      brand={tenant.brand}
      location={tenant.location}
      kindAlias={pageKindAlias}
      kindSlug={kindSlug}
      post={post}
      related={related}
    />
  );
}

/** Preserve `?topic=` when redirecting a topic-filtered list page. */
async function topicQuery(searchParams: Promise<Search>): Promise<string> {
  const { topic } = await searchParams;
  return topic ? `?topic=${encodeURIComponent(topic)}` : "";
}
