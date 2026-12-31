import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { canonicalAliasForKind, kindRoutesForBrand } from "@/lib/brands/routes";
import {
  getBlogPostsForBrand,
  getTopicsForBrand,
} from "@/lib/wp/blog-loader";
import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
} from "@/components/primitives";
import { BlogPostCard } from "@/components/blog/blog-post-card";
import { buildMetadata, brandTitleName } from "@/lib/seo/metadata";
import { RESPITE_OPTIONAL_REFERENCE_SLUG } from "@/lib/brands/respitecare-editorial";

type Params = { slug: string };

const topicIntroductions: Record<string, string> = {
  "memory-care": "Ask how the person helping would respond if your family member felt unsettled.",
  "family-caregivers": "Which tasks could someone else take on? Start by choosing one day you need covered.",
  "respite-care": "Compare a visit at home with a day program or an overnight stay.",
  "caregiver-stories": "Read how one caregiver made room for a weekly choir rehearsal.",
};

const topicHeadings: Record<string, string> = {
  "memory-care": "Memory care",
  "family-caregivers": "Family caregivers",
  "respite-care": "Respite care options",
  "caregiver-stories": "Caregiver stories",
};

const topicNextSteps: Record<string, { label: string; href: string }> = {
  "memory-care": { label: "Choosing respite care for someone with dementia", href: "/handbooks/choosing-the-right-respite-care-for-someone-with-dementia" },
  "family-caregivers": { label: "How to divide tasks with siblings", href: "/handbooks/talking-with-siblings-about-sharing-the-load" },
  "respite-care": { label: "Compare care settings", href: "/#respite-options" },
};

function findTopic(topics: { slug: string; name: string }[], slug: string, domain: string) {
  const topic = topics.find((entry) => entry.slug === slug);
  if (topic || domain !== "respitecare.ai" || slug !== "caregiver-stories") return topic;
  return { slug, name: "Caregiver stories" };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };

  const topics = await getTopicsForBrand(tenant.brand.databaseId, {
    subdomain: tenant.subdomain,
  });
  const topic = findTopic(topics, slug, tenant.brand.domain);
  if (!topic) return { title: "Topic not found", robots: "noindex,nofollow" };

  const brandName = brandTitleName(tenant.brand);
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: `/topics/${slug}`,
    // The layout template appends the brand once.
    title: topic.name,
    description: tenant.brand.domain === "respitecare.ai" ? topicIntroductions[slug] || `Respite care resources about ${topic.name.toLowerCase()}.` : `Practical articles on ${topic.name.toLowerCase()} for families: guides, caregiver stories and expert advice from ${brandName}.`,
  });
}

export default async function TopicArchive({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const tenant = await resolveTenant();
  if (!tenant) notFound();

  const topics = await getTopicsForBrand(tenant.brand.databaseId, {
    subdomain: tenant.subdomain,
  });
  const topic = findTopic(topics, slug, tenant.brand.domain);
  if (!topic) notFound();

  const topicPosts = await getBlogPostsForBrand(tenant.brand.databaseId, {
    subdomain: tenant.subdomain,
    topicSlug: slug,
  });
  // The benefits reference stays in the guides index, not in topic results.
  const posts = tenant.brand.domain === "respitecare.ai"
    ? topicPosts
        .filter((post) => post.slug !== RESPITE_OPTIONAL_REFERENCE_SLUG)
        // The family topic leads with the sibling conversation.
        .sort((a, b) => Number(b.slug === "talking-with-siblings-about-sharing-the-load") - Number(a.slug === "talking-with-siblings-about-sharing-the-load"))
    : topicPosts;

  // With no published story, the topic has one landing page: the stories index.
  if (tenant.brand.domain === "respitecare.ai" && slug === "caregiver-stories" && !posts.length) {
    redirect("/caregivers");
  }

  // Each post links into the canonical kind-aliased URL for its post_kind on
  // this brand (the first alias listed in KIND_ROUTES).
  const kindRoutes = kindRoutesForBrand(tenant.brand) || {};
  const canonicalAliasByKind: Record<string, string> = {};
  for (const kindSlug of new Set(Object.values(kindRoutes))) {
    const alias = canonicalAliasForKind(tenant.brand, kindSlug);
    if (alias) canonicalAliasByKind[kindSlug] = alias;
  }

  return (
    <main>
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg">
            <Stack direction="column" gap="sm">
              <Text
                size="sm"
                color="primary"
                weight="medium"
                className="uppercase tracking-widest"
              >
                Topic
              </Text>
              <Heading level={1} size="xl" weight="bold">
                {(tenant.brand.domain === "respitecare.ai" && topicHeadings[slug]) || topic.name}
              </Heading>
              {tenant.brand.domain === "respitecare.ai" && topicIntroductions[slug] && <p className="max-w-prose leading-relaxed">{topicIntroductions[slug]}</p>}
              {tenant.brand.domain === "respitecare.ai" && topicNextSteps[slug] && (
                <a href={topicNextSteps[slug].href} className="inline-flex min-h-11 items-center self-start font-bold text-[#176447] underline underline-offset-4">{topicNextSteps[slug].label}</a>
              )}
              <Text size="lg" color="muted">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </Text>
            </Stack>

            {posts.length === 0 ? (
              <Surface variant="muted" pad="2xl" radius="md">
                <Text size="md" color="muted" className="text-center">
                  No articles in this topic yet.
                </Text>
              </Surface>
            ) : (
              <Grid columns="3" gap="md">
                {posts.map((post) => {
                  const alias = post.kindSlug ? canonicalAliasByKind[post.kindSlug] : null;
                  if (!alias) return null;
                  return (
                    <BlogPostCard
                      key={post.databaseId}
                      post={post}
                      hrefBase={`/${alias}`}
                      // Cards sit directly under the page h1 here, so they are
                      // h2 rather than the h3 they use under a list heading.
                      headingLevel={2}
                    />
                  );
                })}
              </Grid>
            )}
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
