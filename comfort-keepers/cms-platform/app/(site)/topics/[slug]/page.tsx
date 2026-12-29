import { notFound } from "next/navigation";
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

type Params = { slug: string };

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
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) return { title: "Topic not found", robots: "noindex,nofollow" };

  const brandName = brandTitleName(tenant.brand);
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: `/topics/${slug}`,
    // The layout template appends the brand once.
    title: topic.name,
    description: `Practical articles on ${topic.name.toLowerCase()} for families: guides, caregiver stories and expert advice from ${brandName}.`,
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
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) notFound();

  const posts = await getBlogPostsForBrand(tenant.brand.databaseId, {
    subdomain: tenant.subdomain,
    topicSlug: slug,
  });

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
                {topic.name}
              </Heading>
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
