import Link from "next/link";
import NextImage from "next/image";
import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
  Icon,
  Button,
} from "@/components/primitives";
import { Byline } from "../../blog/byline";
import { ShareButtons } from "../../blog/share-buttons";
import { TableOfContents } from "../../blog/table-of-contents";
import { FaqAccordion } from "../../blog/faq-accordion";
import { TopicChips } from "../../blog/topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { ElderCareAccessiblePalette, ELDERCARE_PRIMARY_ON_DARK_CLASS } from "./palette";
import type { BlogListProps, BlogPostProps } from "@/lib/brands/registry";

function titleCase(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function ElderCareServicesBlogList({
  brand,
  kindAlias,
  posts,
  availableTopics,
  activeTopicSlug,
}: BlogListProps) {
  const activeTopic = activeTopicSlug
    ? availableTopics.find((t) => t.slug === activeTopicSlug) ?? null
    : null;

  const featuredPost = posts.length > 0 ? posts[0] : null;
  const restPosts = posts.length > 1 ? posts.slice(1) : [];

  return (
    <main>
      <ElderCareAccessiblePalette />
      {/* ================= HEADER & FEATURED SECTION ================= */}
      <section className="relative min-h-[70vh] flex items-center bg-[#FFF9F5] overflow-hidden pt-24 md:pt-32 pb-16 md:pb-24">
        {/* Subtle Decorative Background Element */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

        <Container size="lg" padX="lg" className="relative z-10 w-full">
          <div className="mb-16 space-y-6 max-w-3xl">
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white border border-primary/20 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.25em]">
                {titleCase(kindAlias)}
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-gray-900 leading-[1.05] tracking-tight">
              {activeTopic ? activeTopic.name : `Insights & Resources`}
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              {activeTopic
                ? `Browse our latest articles about ${activeTopic.name.toLowerCase()} tailored for you.`
                : `Practical advice, real stories, and comprehensive guides for family caregivers.`}
            </p>

            {/* Topic Filter Row */}
            {availableTopics.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-6">
                <Link
                  href={`/${kindAlias}`}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all ${!activeTopicSlug
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50"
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
                      className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-all ${active
                        ? "bg-primary text-white shadow-md shadow-primary/20"
                        : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50"
                        }`}
                    >
                      {t.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Featured Post Split Layout */}
          {featuredPost && !activeTopicSlug && (
            <Link href={`/${kindAlias}/${featuredPost.slug}`} className="group block focus:outline-none">
              <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 bg-white p-6 lg:p-8 rounded-[3rem] border border-gray-100 shadow-xl shadow-primary/5 hover:border-primary/20 transition-all duration-500">
                {/* Image Side */}
                <div className="w-full lg:w-[50%] relative aspect-[16/10] lg:aspect-[4/3] rounded-[2rem] overflow-hidden bg-gray-50">
                  {featuredPost.heroImage?.sourceUrl ? (
                    <NextImage
                      src={featuredPost.heroImage.sourceUrl}
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Icon name="Image" size="lg" className="text-gray-300" />
                    </div>
                  )}
                  <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-primary shadow-sm">
                    Featured
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-[50%] flex flex-col justify-center px-4 lg:pr-10 lg:pl-0 space-y-6">
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-primary">
                    {featuredPost.kindSlug && <span>{featuredPost.kindSlug}</span>}
                    {featuredPost.readTimeMinutes && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-primary/30"></span>
                        <span>{featuredPost.readTimeMinutes} min read</span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 leading-tight group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>

                  {featuredPost.dek && (
                    <div
                      className="text-gray-500 text-lg leading-relaxed line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: featuredPost.dek }}
                    />
                  )}

                  <div className="pt-4 flex items-center gap-4 border-t border-gray-100">
                    {featuredPost.author?.photo?.sourceUrl ? (
                      <NextImage src={featuredPost.author.photo.sourceUrl} alt={featuredPost.author.name} width={48} height={48} sizes="48px" className="h-12 w-12 rounded-full object-cover shadow-sm bg-gray-50" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-display font-bold text-primary">
                        {(featuredPost.author?.name || "E").charAt(0)}
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900">{featuredPost.author?.name || "Editorial Team"}</span>
                      {featuredPost.date && (
                        <span className="text-sm text-gray-500">
                          {new Date(featuredPost.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                        </span>
                      )}
                    </div>
                    <div className="ml-auto w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon name="ArrowRight" size="sm" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )}
        </Container>
      </section>

      {/* ================= GRID SECTION ================= */}
      <section className="py-16 md:py-24 bg-gray-50/50 min-h-[50vh]">
        <Container size="lg" padX="lg">
          {posts.length === 0 ? (
            <div className="w-full max-w-4xl mx-auto border border-gray-200 rounded-xl bg-white p-8 md:p-16 flex flex-col items-center justify-center text-center">
              <Icon name="BookOpen" size="lg" className="text-gray-500 mb-4" />
              <h2 className="font-display font-bold text-3xl text-gray-900 mb-3 tracking-tight">
                {activeTopic ? "Topic empty" : "No content found"}
              </h2>
              <p className="text-gray-600 text-lg">
                {activeTopic
                  ? `We haven't published any articles about "${activeTopic.name}" just yet.`
                  : "No articles are available right now. Check back soon."}
              </p>
              {activeTopic && (
                <div className="mt-8">
                  <Link href={`/${kindAlias}`} className="text-primary hover:text-primary/80 font-medium underline underline-offset-4 transition-colors">
                    Clear filters
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-12">
              {/* Show heading only if featured post is not displayed (when searching topic) or we have restPosts */}
              {(!featuredPost || activeTopicSlug || restPosts.length > 0) && (
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900">
                    {activeTopicSlug ? `Articles in ${activeTopic?.name}` : "Latest Articles"}
                  </h2>
                  {featuredPost && !activeTopicSlug && (
                    <p className="text-gray-500 font-medium">Discover recent updates</p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {/* If activeTopic is selected, we map OVER ALL POSTS. Otherwise map over restPosts */}
                {(activeTopicSlug ? posts : restPosts).map((p) => (
                  <Link
                    key={p.databaseId}
                    href={`/${kindAlias}/${p.slug}`}
                    className="group flex flex-col h-full bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:border-primary/20 hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-gray-50">
                      {p.heroImage?.sourceUrl ? (
                        <NextImage
                          src={p.heroImage.sourceUrl}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Icon name="Image" size="lg" className="text-gray-300" />
                        </div>
                      )}

                      <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-primary">
                        {p.kindSlug || "Article"}
                      </div>
                    </div>
                    <div className="p-6 md:p-10 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-4 text-xs text-gray-600 font-medium tracking-wide">
                        {p.date && <span>{new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>}
                        {p.readTimeMinutes && (
                          <>
                            <span>•</span>
                            <span>{p.readTimeMinutes} min read</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-xl text-gray-900 mb-4 group-hover:text-primary transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                      <div
                        className="text-gray-500 text-sm line-clamp-3 mb-8 leading-relaxed flex-1"
                        dangerouslySetInnerHTML={{ __html: p.dek || "" }}
                      />
                      <div className="mt-auto flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary group-hover:gap-3 transition-all">
                        Read article <Icon name="ArrowRight" size="sm" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}

/** Renders the brand-specific editorial article view for 24 Home Care Near Me. */
export function ElderCareServicesBlogPost({
  brand,
  post,
  related,
  kindAlias,
}: BlogPostProps) {
  const pageUrl = `https://${brand.domain}/${kindAlias}/${post.slug}`;
  const schema = buildBlogPostSchema({ brand, post, pageUrl, kindAlias });
  const { html: bodyWithIds, toc } = extractToc(post.body || "");

  return (
    <main className="bg-[#FCFCFD] pb-2xl">
      <ElderCareAccessiblePalette />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Editorial Hero */}
      <section className="py-2xl relative overflow-hidden bg-white">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(30deg, #F87171 12%, transparent 12.5%, transparent 87%, #F87171 87.5%, #F87171), linear-gradient(150deg, #F87171 12%, transparent 12.5%, transparent 87%, #F87171 87.5%, #F87171), linear-gradient(30deg, #F87171 12%, transparent 12.5%, transparent 87%, #F87171 87.5%, #F87171), linear-gradient(150deg, #F87171 12%, transparent 12.5%, transparent 87%, #F87171 87.5%, #F87171), linear-gradient(60deg, #F87171 25%, transparent 25.5%, transparent 75%, #F87171 75.5%, #F87171), linear-gradient(60deg, #F87171 25%, transparent 25.5%, transparent 75%, #F87171 75.5%, #F87171)",
            backgroundSize: "80px 140px",
          }}
        />

        <Container size="lg" padX="lg" className="relative z-10">
          <Surface
            variant="default"
            pad="lg"
            radius="2xl"
            className="bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.06)] border border-gray-100"
          >
            <div className="flex flex-col lg:flex-row gap-2xl items-center">
              <div className="flex-1 w-full lg:w-1/2">
                <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl bg-gray-50 relative border border-gray-50">
                  {post.heroImage?.sourceUrl && (
                    <NextImage src={post.heroImage.sourceUrl} alt={post.heroImage.altText || post.title} fill priority fetchPriority="high" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  )}
                  <div className="absolute top-6 left-6">
                    <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                      <Text size="xs" weight="bold" color="primary" className="uppercase tracking-widest">
                        {post.kindSlug === "guide" ? "Care Guide" : "Story"}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>

              <Stack direction="column" gap="lg" className="w-full lg:w-1/2 justify-center lg:pl-xl text-left">
                <div className="flex flex-wrap gap-2">
                  <TopicChips topics={post.topics} size="sm" />
                </div>

                <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-7xl leading-[1.1] text-gray-900 tracking-tight break-words">
                  {post.title}
                </h1>

                {post.dek && (
                  <Text size="lg" className="leading-relaxed text-gray-500 font-medium italic">
                    "{post.dek}"
                  </Text>
                )}

                <div className="pt-8 border-t border-gray-100">
                  <Byline
                    author={post.author}
                    reviewer={post.reviewer}
                    readTimeMinutes={post.readTimeMinutes}
                    lastUpdatedAt={post.lastUpdatedAt || post.modified}
                  />
                </div>
              </Stack>
            </div>
          </Surface>
        </Container>
      </section>

      {/* Body + Sidebar */}
      <Container size="lg" padX="lg" className="py-2xl">
        <div className="grid gap-2xl lg:grid-cols-[1fr_22rem]">
          <Stack direction="column" gap="2xl" className="min-w-0">
            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />
            <div className="mt-xl">
              <FaqAccordion faqs={post.faqs} />
            </div>
          </Stack>

          <aside>
            <div className="sticky top-[8rem] space-y-xl">
              {post.author && (
                <Surface variant="muted" pad="lg" radius="xl" className="bg-gray-50 border border-gray-100 shadow-sm">
                  <Stack direction="column" gap="md">
                    <div className="flex items-center gap-4">
                      {post.author.photo?.sourceUrl && (
                        <NextImage src={post.author.photo.sourceUrl} alt="" width={56} height={56} sizes="56px" className="h-14 w-14 rounded-full border-2 border-white shadow-sm object-cover" />
                      )}
                      <Stack direction="column" className="gap-0">
                        <Text size="sm" weight="bold" className="text-gray-900">{post.author.name}</Text>
                        <Text size="xs" className="text-gray-600">Expert Contributor</Text>
                      </Stack>
                    </div>
                    <Text size="xs" className="leading-relaxed text-gray-500 line-clamp-3">
                      {post.author.bio || "Leading the way in compassionate care and family support strategies."}
                    </Text>
                  </Stack>
                </Surface>
              )}

              {toc.length > 0 && (
                <Surface variant="default" pad="lg" radius="xl" className="bg-white border border-gray-100 shadow-sm">
                  <Text size="xs" weight="bold" className="mb-4 block uppercase tracking-[0.2em] text-primary">
                    In This Article
                  </Text>
                  <TableOfContents toc={toc} />
                </Surface>
              )}

              <Surface variant="default" pad="lg" radius="xl" className="bg-white border border-gray-100 shadow-sm">
                <Text size="xs" weight="bold" className="mb-4 block uppercase tracking-[0.2em] text-gray-600">
                  Spread the Word
                </Text>
                <ShareButtons title={post.title} url={pageUrl} />
              </Surface>

              <Surface variant="default" pad="lg" radius="xl" className="bg-gray-900 text-white shadow-xl">
                <Stack direction="column" gap="md">
                  <span className={`text-xs leading-normal font-bold uppercase tracking-widest ${ELDERCARE_PRIMARY_ON_DARK_CLASS}`}>Personalized Support</span>
                  <Heading level={3} size="sm" weight="bold" color="inverse" className="leading-snug">Need round-the-clock caregivers?</Heading>
                  <Text size="xs" className="text-white/60 leading-relaxed mb-2">Our local coordinators are ready to build a specialized care plan for your loved ones.</Text>
                  <Button variant="solid" size="sm" href="/contact" className="w-full">Get Started</Button>
                </Stack>
              </Surface>
            </div>
          </aside>
        </div>
      </Container>

      {/* Related Articles */}
      {related.length > 0 && (
        <Surface variant="muted" pad="2xl" className="border-t mt-2xl bg-white/50 backdrop-blur-sm">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
              <div className="flex justify-between items-end mb-8">
                <Stack direction="column" gap="xs">
                  <Heading level={2} size="xl" weight="bold" className="text-gray-900 tracking-tight">Recent Articles</Heading>
                  <Text size="sm" className="text-gray-500">Continue exploring our latest insights</Text>
                </Stack>
                <Link
                  href={`/${kindAlias}`}
                  className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors"
                >
                  View Library <Icon name="ArrowRight" size="sm" />
                </Link>
              </div>

              <Grid columns="3" gap="xl">
                {related.map((p) => (
                  <Link key={p.databaseId} href={`/${canonicalAliasForKind(brand, p.kindSlug) ?? kindAlias}/${p.slug}`} className="group block h-full">
                    <Stack direction="column" gap="lg" className="h-full">
                      <div className="aspect-[16/10] relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm group-hover:shadow-md transition-shadow">
                        {p.heroImage?.sourceUrl && (
                          <NextImage src={p.heroImage.sourceUrl} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform group-hover:scale-105" />
                        )}
                      </div>
                      <Stack direction="column" gap="sm" className="flex-1">
                        <Heading level={3} size="md" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2 leading-snug text-gray-900">
                          {p.title}
                        </Heading>
                        {p.dek && (
                          <Text size="sm" className="text-gray-500 line-clamp-2 leading-relaxed">{p.dek}</Text>
                        )}
                        <div className="pt-4 flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all duration-300 mt-auto text-[10px] uppercase tracking-widest">
                          Read More <Icon name="ArrowRight" size="sm" />
                        </div>
                      </Stack>
                    </Stack>
                  </Link>
                ))}
              </Grid>
            </Stack>
          </Container>
        </Surface>
      )}
    </main>
  );
}
