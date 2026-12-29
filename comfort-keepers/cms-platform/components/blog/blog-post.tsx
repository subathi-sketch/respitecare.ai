import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
  Image,
} from "@/components/primitives";
import { Byline } from "./byline";
import { BlogPostCard } from "./blog-post-card";
import { ShareButtons } from "./share-buttons";
import { TableOfContents } from "./table-of-contents";
import { FaqAccordion } from "./faq-accordion";
import { AuthorBioCard } from "./author-bio-card";
import { TopicChips } from "./topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import type { BlogPostProps } from "@/lib/brands/registry";

export function BlogPost({ brand, kindAlias, post, related }: BlogPostProps) {
  const pageUrl = `https://${brand.domain}/${kindAlias}/${post.slug}`;
  const schema = buildBlogPostSchema({ brand, post, pageUrl, kindAlias });
  const { html: bodyWithIds, toc } = extractToc(post.body || "");

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero — title + dek + byline */}
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg" className="max-w-[48rem]">
            <Heading level={1} size="xl" weight="bold">
              {post.title}
            </Heading>
            {post.dek && (
              <Text size="lg" color="muted">
                {post.dek}
              </Text>
            )}
            <Byline
              author={post.author}
              reviewer={post.reviewer}
              readTimeMinutes={post.readTimeMinutes}
              lastUpdatedAt={post.lastUpdatedAt || post.modified}
            />
            <TopicChips topics={post.topics} size="sm" />
          </Stack>
        </Container>
      </Surface>

      {post.heroImage?.sourceUrl && (
        <Container size="lg" padX="lg">
          <Image
            src={post.heroImage.sourceUrl}
            alt={post.heroImage.altText || post.title}
            ratio="wide"
            radius="lg"
          />
        </Container>
      )}

      {/* 2-column body: TOC sidebar + prose */}
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <div className="grid gap-xl lg:grid-cols-[16rem_1fr]">
            <aside className="hidden lg:block">
              <TableOfContents toc={toc} />
            </aside>

            <Stack direction="column" gap="2xl" className="min-w-0">
              {bodyWithIds && (
                <article
                  className="prose-blog"
                  dangerouslySetInnerHTML={{ __html: bodyWithIds }}
                />
              )}

              <FaqAccordion faqs={post.faqs} />

              <Stack direction="column" gap="md">
                <Text size="sm" weight="medium">
                  Share this article
                </Text>
                <ShareButtons title={post.title} url={pageUrl} />
              </Stack>

              {post.author && <AuthorBioCard author={post.author} />}
            </Stack>
          </div>
        </Container>
      </Surface>

      {/* Related */}
      {related.length > 0 && (
        <Surface pad="2xl" variant="muted">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="lg">
              <Heading level={2} size="lg" weight="bold">
                Related articles
              </Heading>
              <Grid columns="3" gap="md">
                {related.map((p) => (
                  <BlogPostCard
                    key={p.databaseId}
                    post={p}
                    hrefBase={`/${canonicalAliasForKind(brand, p.kindSlug) ?? kindAlias}`}
                  />
                ))}
              </Grid>
            </Stack>
          </Container>
        </Surface>
      )}
    </main>
  );
}
