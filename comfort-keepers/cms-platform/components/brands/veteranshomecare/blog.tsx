import Link from "next/link";
import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
  Button,
  Icon,
} from "@/components/primitives";
import { Byline } from "../../blog/byline";
import { ShareButtons } from "../../blog/share-buttons";
import { TableOfContents } from "../../blog/table-of-contents";
import { FaqAccordion } from "../../blog/faq-accordion";
import { AuthorBioCard } from "../../blog/author-bio-card";
import { TopicChips } from "../../blog/topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { type BlogListProps, BlogPostProps } from "@/lib/brands/registry";

/** Renders the brand-specific magazine-style listing for Veterans Home Care. */
export function VeteransHomeCareBlogList({
  brand,
  posts,
  availableTopics,
  activeTopicSlug,
  kindAlias,
}: BlogListProps) {
  const activeTopic = activeTopicSlug
    ? availableTopics.find((t) => t.slug === activeTopicSlug) ?? null
    : null;

  const [featured, ...others] = posts;

  // Dynamically reverse resolve domain route segments to prevent dynamic 404 errors
  // Canonical alias for each post's own kind: first alias listed in KIND_ROUTES.
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? kindAlias;

  return (
    <main className="bg-[#fdfbf7] min-h-screen">
      {/* Editorial Header */}
      <Surface variant="muted" pad="2xl" className="border-b bg-white">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="md" className="max-w-[48rem]">
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.2em] text-[#A85434]">Veteran Care Insights</Text>
            <Heading level={1} size="display" weight="bold">
              {activeTopic ? activeTopic.name : "Honoring Service with Expert Care"}
            </Heading>
            <Text size="lg" color="muted" className="leading-relaxed">
              {activeTopic
                ? `Resources and guidance regarding ${activeTopic.name.toLowerCase()} for veterans and their families.`
                : "Expert resources for veterans and their families. Navigating VA benefits, home care options, and health insights for those who served."}
            </Text>
          </Stack>
        </Container>
      </Surface>

      {/* Magazine Hero */}
      {featured && !activeTopicSlug && (
        <section className="py-2xl relative">
          <Container size="lg" padX="lg">
            <Link href={`/${getAlias(featured.kindSlug)}/${featured.slug}`} className="group block">
              <Surface variant="default" pad="none" radius="2xl" className="bg-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-[#E5E7EB] hover:shadow-[0_48px_80px_-16px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden">
                <div className="flex flex-col lg:flex-row">

                  {/* Left Side: Image */}
                  <div className="lg:w-[60%] aspect-[16/10] lg:aspect-auto relative overflow-hidden">
                    {featured.heroImage?.sourceUrl && (
                      <img
                        src={featured.heroImage.sourceUrl}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute top-8 left-8">
                      <div className="bg-[#A85434] text-white px-4 py-1.5 rounded-full shadow-sm text-[10px] font-black uppercase tracking-widest">
                        Featured Article
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Typography */}
                  <div className="lg:w-[40%] p-8 lg:p-12 flex flex-col justify-center gap-6">
                    <div className="flex items-center gap-3">
                      <TopicChips topics={featured.topics} size="xs" linkable={false} />
                      <Text size="xs" color="muted" weight="bold">{featured.readTimeMinutes} min read</Text>
                    </div>

                    <Heading level={2} size="xl" weight="bold" className="leading-[1.1] text-[#111827] tracking-tight">
                      {featured.title}
                    </Heading>

                    <Text size="md" color="muted" className="line-clamp-3 leading-relaxed text-[#4B5563]">
                      {featured.dek}
                    </Text>

                    <div className="pt-4 flex items-center gap-2 text-[#A85434] font-extrabold group-hover:gap-4 transition-all duration-300">
                      <Text size="md">Continue Reading</Text>
                      <Icon name="ArrowRight" size="sm" />
                    </div>
                  </div>

                </div>
              </Surface>
            </Link>
          </Container>
        </section>
      )}

      {/* Topic Navigator */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b py-5">
        <Container size="lg" padX="lg">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth">
            <Link href={`/${kindAlias}`} className={`text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap ${!activeTopicSlug ? 'text-[#A85434]' : 'text-stone-500 hover:text-stone-900'}`}>All Topics</Link>
            {availableTopics.map(t => (
              <Link key={t.slug} href={`/${kindAlias}?topic=${t.slug}`} className={`text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${activeTopicSlug === t.slug ? 'text-[#A85434]' : 'text-stone-500 hover:text-stone-900'}`}>
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {/* Grid Feed */}
      <Container size="lg" padX="lg" className="py-2xl">
        {posts.length > 0 ? (
          <Grid columns="3" gap="xl">
            {(activeTopicSlug ? posts : others).map((p) => (
              <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block">
                <Stack direction="column" gap="lg">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-white relative border border-stone-200/50 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-[#B45F3E]/20">
                    {p.heroImage?.sourceUrl && (
                      <img src={p.heroImage.sourceUrl} alt="" className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                    )}
                  </div>
                  <Stack direction="column" gap="sm">
                    <Stack direction="row" gap="xs" align="center">
                      <Text size="xs" weight="bold" className="text-[#A85434] uppercase tracking-widest">
                        {p.readTimeMinutes} min read
                      </Text>
                      <Text size="xs" color="muted">·</Text>
                      <Text size="xs" color="muted" weight="medium">{p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}</Text>
                    </Stack>
                    <Heading level={2} size="md" weight="bold" className="group-hover:text-[#A85434] transition-colors line-clamp-2 leading-snug">
                      {p.title}
                    </Heading>
                    <Text size="sm" color="muted" className="line-clamp-2 leading-relaxed">{p.dek}</Text>
                  </Stack>
                </Stack>
              </Link>
            ))}
          </Grid>
        ) : (
          <Surface variant="muted" pad="2xl" radius="xl" className="text-center border-2 border-dashed">
            <Text color="muted">Our editorial team is currently preparing more resources for this topic.</Text>
          </Surface>
        )}
      </Container>
    </main>
  );
}

/** Renders the brand-specific editorial article view for Veterans Home Care. */
export function VeteransHomeCareBlogPost({
  brand,
  post,
  related,
  kindAlias,
}: BlogPostProps) {
  const pageUrl = `https://${brand.domain}/${kindAlias}/${post.slug}`;
  const schema = buildBlogPostSchema({ brand, post, pageUrl, kindAlias });
  const { html: bodyWithIds, toc } = extractToc(post.body || "");

  // Dynamically reverse resolve domain route segments to prevent dynamic 404 errors
  // Canonical alias for each post's own kind: first alias listed in KIND_ROUTES.
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? kindAlias;

  return (
    <main>
    <article className="bg-white pb-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Cinematic Hero */}
      <section className="relative">
        {/* Full-width hero image */}
        <div className="relative w-full h-[28rem] lg:h-[36rem] overflow-hidden bg-stone-900">
          {post.heroImage?.sourceUrl && (
            <img
              src={post.heroImage.sourceUrl}
              alt={post.heroImage.altText || ""}
              className="absolute inset-0 w-full h-full object-cover object-[center_10%] opacity-70"
            />
          )}
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/30 to-transparent" />
        </div>

        {/* Floating article header card */}
        <Container size="lg" padX="lg">
          <div className="relative -mt-48 lg:-mt-56 z-10 pb-12">
            <div className="bg-white rounded-3xl shadow-[0_32px_80px_-16px_rgba(0,0,0,0.12)] border border-stone-100 p-8 lg:p-14 max-w-4xl">

              {/* Topic chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                <TopicChips topics={post.topics} size="sm" />
              </div>

              {/* Title */}
              <Heading level={1} size="display" weight="bold" className="leading-[1.05] text-stone-900 tracking-tight mb-6">
                {post.title}
              </Heading>

              {/* Dek / Subtitle */}
              {post.dek && (
                <div className="mb-8">
                  <Text size="lg" color="muted" className="leading-relaxed text-stone-500 font-medium italic border-l-4 border-[#B45F3E] pl-6 py-2">
                    {post.dek}
                  </Text>
                </div>
              )}

              {/* Byline */}
              <div className="pt-6 border-t border-stone-100">
                <Byline
                  author={post.author}
                  reviewer={post.reviewer}
                  readTimeMinutes={post.readTimeMinutes}
                  lastUpdatedAt={post.lastUpdatedAt || post.modified}
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Three-Column Content Layout */}
      <div className="w-full px-lg lg:px-16 py-2xl">
        <div className="grid gap-xl lg:grid-cols-[16rem_1fr_18rem] items-start">

          {/* Left Column: Outline / Navigation */}
          <aside className="hidden lg:block sticky top-[8rem]">
            <Surface variant="default" pad="lg" radius="2xl" className="bg-white border border-stone-100 shadow-sm">
              <Text size="xs" weight="bold" className="mb-6 block uppercase tracking-[0.2em] text-[#A85434]">Article Outline</Text>
              <TableOfContents toc={toc} />
            </Surface>
          </aside>

          {/* Center Column: Main Body */}
          <div className="min-w-0">
            {/* Inline Table of Contents for Mobile */}
            <div className="lg:hidden mb-8">
              <Surface variant="default" pad="lg" radius="2xl" className="bg-white border border-stone-100 shadow-sm">
                <Text size="xs" weight="bold" className="mb-6 block uppercase tracking-[0.2em] text-[#A85434]">Article Outline</Text>
                <TableOfContents toc={toc} />
              </Surface>
            </div>

            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />

            {/* FAQs */}
            {post.faqs.length > 0 && (
              <div className="mt-16 pt-16 border-t border-stone-100">
                <Heading level={2} size="lg" weight="bold" className="mb-10 text-stone-900">Common Questions</Heading>
                <FaqAccordion faqs={post.faqs} />
              </div>
            )}
          </div>

          {/* Right Column: Author Bio & Share */}
          <aside className="sticky top-[8rem] space-y-xl">
            {/* Author Insight */}
            {post.author && (
              <Surface variant="muted" pad="lg" radius="2xl" className="bg-[#fdfbf7] border border-stone-100">
                <Stack direction="column" gap="md">
                  <div className="flex items-center gap-4">
                    {post.author.photo?.sourceUrl && (
                      <img src={post.author.photo.sourceUrl} alt="" className="w-16 h-16 rounded-full border-2 border-white shadow-md object-cover" />
                    )}
                    <Stack direction="column" className="gap-0">
                      <Text size="sm" weight="bold" className="text-stone-900 uppercase tracking-widest">{post.author.name}</Text>
                      <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.1em] text-[#A85434]">Care Advisor</Text>
                    </Stack>
                  </div>
                  <Text size="xs" className="leading-relaxed text-stone-600">
                    {post.author.bio || "Dedicated to providing veterans with the resources and compassionate care they deserve after a lifetime of service."}
                  </Text>
                </Stack>
              </Surface>
            )}

            {/* Share Action */}
            <Surface variant="default" pad="lg" radius="2xl" className="bg-white border border-stone-100 shadow-sm">
              <Text size="xs" weight="bold" className="mb-6 block uppercase tracking-[0.2em] text-stone-500">Share Resource</Text>
              <ShareButtons title={post.title} url={pageUrl} />
            </Surface>
          </aside>

        </div>
      </div>

      {/* Discovery Feed */}
      {related.length > 0 && (
        <section className="bg-stone-50 py-2xl border-t border-stone-100">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
              <div className="flex flex-col gap-2 mb-8">
                <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.2em] text-[#A85434]">Keep Reading</Text>
                <Heading level={2} size="xl" weight="bold" className="text-stone-900 tracking-tight">More for Veterans & Families</Heading>
              </div>

              <Grid columns="3" gap="xl">
                {related.map(p => (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block">
                    <Stack direction="column" gap="lg">
                      <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm group-hover:shadow-xl transition-all duration-300">
                        {p.heroImage?.sourceUrl && <img src={p.heroImage.sourceUrl} alt="" className="w-full h-full object-cover object-top transition-transform group-hover:scale-105" />}
                      </div>
                      <Stack direction="column" gap="sm">
                        <div className="flex items-center gap-2">
                          <Text size="xs" weight="bold" color="primary" className="uppercase tracking-widest text-[#A85434]">{p.author?.name || "Advisor"}</Text>
                          <Text size="xs" color="muted">·</Text>
                          <Text size="xs" color="muted" weight="bold">{p.readTimeMinutes} min</Text>
                        </div>
                        <Heading level={3} size="md" weight="bold" className="group-hover:text-[#A85434] transition-colors line-clamp-2 leading-snug text-stone-900">
                          {p.title}
                        </Heading>
                        <div className="pt-4 flex items-center gap-2 text-[#A85434] font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                          <span>Read Article</span>
                          <Icon name="ArrowRight" size="sm" />
                        </div>
                      </Stack>
                    </Stack>
                  </Link>
                ))}
              </Grid>
            </Stack>
          </Container>
        </section>
      )}
    </article>
    </main>
  );
}
