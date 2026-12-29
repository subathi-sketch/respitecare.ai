import Link from "next/link";
import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
} from "@/components/primitives";
import { BlogPostCard } from "./blog-post-card";
import type { BlogListProps } from "@/lib/brands/registry";

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function BlogList({
  kindAlias,
  posts,
  availableTopics,
  activeTopicSlug,
}: BlogListProps) {
  const activeTopic = activeTopicSlug
    ? availableTopics.find((t) => t.slug === activeTopicSlug) ?? null
    : null;

  // Split posts into Featured and Rest
  const featuredPost = posts.length > 0 ? posts[0] : null;
  const restPosts = posts.length > 1 ? posts.slice(1) : [];

  return (
    <main>
      {/* Blog Header */}
      <Surface pad="2xl" variant="muted" className="border-b border-border">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl" className="max-w-[48rem]">
            <Stack direction="column" gap="md">
              <Text size="sm" color="primary" weight="bold" className="uppercase tracking-widest">
                {titleCase(kindAlias)}
              </Text>
              <Heading level={1} size="display" weight="bold">
                {activeTopic ? activeTopic.name : `Expert insights and resources`}
              </Heading>
              <Text size="lg" color="muted">
                {activeTopic 
                  ? `Browse our latest articles about ${activeTopic.name.toLowerCase()}.`
                  : `Practical advice, real stories, and comprehensive guides for family caregivers.`}
              </Text>
            </Stack>

            {/* Topic Filters */}
            {availableTopics.length > 0 && (
              <Stack direction="row" gap="sm" wrap aria-label="Filter by topic" className="pt-md">
                <Link
                  href={`/${kindAlias}`}
                  className={`inline-block rounded-full border px-lg py-sm text-body-sm transition-all no-underline font-medium ${
                    !activeTopicSlug
                      ? "bg-primary text-primary-fg border-primary shadow-sm"
                      : "bg-surface text-text-muted border-border hover:border-primary hover:text-primary"
                  }`}
                >
                  All Topics
                </Link>
                {availableTopics.map((t) => {
                  const active = t.slug === activeTopicSlug;
                  return (
                    <Link
                      key={t.slug}
                      href={`/${kindAlias}?topic=${t.slug}`}
                      className={`inline-block rounded-full border px-lg py-sm text-body-sm transition-all no-underline font-medium ${
                        active
                          ? "bg-primary text-primary-fg border-primary shadow-sm"
                          : "bg-surface text-text-muted border-border hover:border-primary hover:text-primary"
                      }`}
                    >
                      {t.name}
                    </Link>
                  );
                })}
              </Stack>
            )}
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="2xl">
            {posts.length === 0 ? (
              <Surface variant="muted" pad="2xl" radius="md" className="border border-dashed border-border">
                <Stack direction="column" gap="md" align="center" className="py-xl">
                  <Text size="lg" weight="medium" color="muted">
                    {activeTopic
                      ? `No articles tagged "${activeTopic.name}" yet.`
                      : "No articles yet. Check back soon."}
                  </Text>
                  {activeTopic && (
                    <Link href={`/${kindAlias}`} className="text-primary underline font-medium">
                      Clear filters and see all articles
                    </Link>
                  )}
                </Stack>
              </Surface>
            ) : (
              <>
                {/* Featured Post */}
                {featuredPost && (
                  <Link href={`/${kindAlias}/${featuredPost.slug}`} className="group block hover:opacity-95 transition-opacity">
                    <div className="grid gap-xl lg:grid-cols-2 items-center">
                      {featuredPost.heroImage?.sourceUrl ? (
                        <div className="aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-xl border border-border">
                          <img 
                            src={featuredPost.heroImage.sourceUrl} 
                            alt={featuredPost.heroImage.altText || featuredPost.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] lg:aspect-[16/10] overflow-hidden rounded-xl bg-surface-muted border border-border flex items-center justify-center">
                          <Text color="muted">No image</Text>
                        </div>
                      )}
                      
                      <Stack direction="column" gap="lg" className="py-lg">
                        <Stack direction="row" gap="sm" align="center" wrap>
                          <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">
                            Featured
                          </Text>
                          {featuredPost.readTimeMinutes && (
                            <>
                              <Text size="xs" color="muted">•</Text>
                              <Text size="xs" color="muted">{featuredPost.readTimeMinutes} min read</Text>
                            </>
                          )}
                        </Stack>
                        
                        <Heading level={2} size="xl" weight="bold" className="group-hover:text-primary transition-colors">
                          {featuredPost.title}
                        </Heading>
                        
                        {featuredPost.dek && (
                          <Text size="lg" color="muted" className="line-clamp-3">
                            {featuredPost.dek}
                          </Text>
                        )}
                        
                        <div className="pt-sm flex items-center gap-md">
                          {featuredPost.author?.photo?.sourceUrl ? (
                            <img src={featuredPost.author.photo.sourceUrl} alt={featuredPost.author.name} className="w-10 h-10 rounded-full object-cover" />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-surface-muted border border-border flex items-center justify-center font-bold text-muted">
                              {(featuredPost.author?.name || "E").charAt(0)}
                            </div>
                          )}
                          <Stack direction="column" className="gap-0">
                            <Text size="sm" weight="bold">{featuredPost.author?.name || "Editorial Team"}</Text>
                            <Text size="xs" color="muted">{featuredPost.date ? new Date(featuredPost.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : ""}</Text>
                          </Stack>
                        </div>
                      </Stack>
                    </div>
                  </Link>
                )}

                {/* Divider if we have more posts */}
                {restPosts.length > 0 && featuredPost && (
                  <div className="h-px bg-border w-full my-md" />
                )}

                {/* Rest of the posts grid */}
                {restPosts.length > 0 && (
                  <Stack direction="column" gap="xl">
                    <Heading level={3} size="lg" weight="bold">
                      Latest Articles
                    </Heading>
                    <Grid columns="3" gap="lg">
                      {restPosts.map((post) => (
                        <BlogPostCard
                          key={post.databaseId}
                          post={post}
                          hrefBase={`/${kindAlias}`}
                        />
                      ))}
                    </Grid>
                  </Stack>
                )}
              </>
            )}
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
