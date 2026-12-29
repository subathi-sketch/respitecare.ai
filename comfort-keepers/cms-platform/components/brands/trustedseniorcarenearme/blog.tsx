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

/** Renders the brand-specific magazine-style listing for Trusted Senior Care. */
export function TrustedSeniorCareBlogList({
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
    <main className="bg-[#FAF9F6] min-h-screen text-stone-800 font-sans antialiased">
      {/* 1. Large Editorial Header Canvas */}
      <Surface variant="default" className="border-b border-stone-200/50 bg-[#F5F2EB] py-16 relative overflow-hidden">
        {/* Soft elegant backing light */}
        <div className="absolute top-[-10rem] right-[-10rem] w-[30rem] h-[30rem] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <Container size="lg" padX="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
                Trusted Senior Care Journal
              </span>
              <Heading level={1} className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-stone-900 tracking-tight leading-[1.05]">
                {activeTopic ? activeTopic.name : "Expert Guidance & Caring Stories"}
              </Heading>
              <Text className="text-sm md:text-base text-stone-600 leading-relaxed font-light max-w-[36rem] mt-2">
                {activeTopic
                  ? `Browse our dynamic care handbook and professional guide focusing on ${activeTopic.name.toLowerCase()}.`
                  : "We believe in empowering families with the empathy, wisdom, and professional expertise needed to navigate aging with absolute confidence."}
              </Text>
            </div>

            {/* Quick stats / brand guarantee in header */}
            <div className="lg:col-span-4 hidden lg:flex justify-end pb-2">
              <div className="p-5 bg-white/60 border border-stone-200/60 rounded-2xl flex items-center gap-4 shadow-sm backdrop-blur-sm max-w-[20rem]">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon name="Heart" size="sm" className="text-primary" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-stone-900">Verified Insights</h2>
                  <span className="text-[10px] text-stone-500 block mt-0.5">Written & Approved by Clinical Experts</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Surface>

      {/* 2. Overlap Banner Featured Article Spotlight */}
      {featured && !activeTopicSlug && (
        <section className="py-16 relative z-10">
          <Container size="lg" padX="lg">
            <Link href={`/${getAlias(featured.kindSlug)}/${featured.slug}`} className="group block">
              <div className="bg-white rounded-[2.5rem] border border-stone-200/40 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_45px_90px_-15px_rgba(0,0,0,0.08)] hover:translate-y-[-4px] transition-all duration-500 overflow-hidden">
                <div className="flex flex-col lg:flex-row items-stretch">

                  {/* Left Side: Editorial Image Block */}
                  <div className="lg:w-[55%] min-h-[22rem] lg:min-h-auto relative overflow-hidden bg-stone-100">
                    {featured.heroImage?.sourceUrl ? (
                      <img
                        src={featured.heroImage.sourceUrl}
                        alt={featured.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-103"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-stone-50 flex items-center justify-center">
                        <Icon name="BookOpen" size="lg" className="text-stone-300" />
                      </div>
                    )}

                    {/* Floating Accent Tag */}
                    <div className="absolute top-6 left-6">
                      <span className="bg-stone-900/90 text-stone-50 font-black uppercase text-[8px] tracking-[0.25em] px-4 py-1.5 rounded-full shadow-md backdrop-blur-sm">
                        Spotlight Feature
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Editorial Info & Typography */}
                  <div className="lg:w-[45%] p-8 sm:p-12 flex flex-col justify-between pl-8 lg:pl-16">
                    <div className="space-y-6">
                      <div className="flex items-center gap-2.5 text-[9px] font-extrabold uppercase tracking-widest text-stone-500">
                        <span>{featured.readTimeMinutes} Min Read</span>
                        <span>•</span>
                        <span>{featured.date ? new Date(featured.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}</span>
                      </div>

                      <h2 className="font-display font-black text-2xl sm:text-3xl text-stone-900 leading-tight tracking-tight hover:text-primary transition-colors">
                        {featured.title}
                      </h2>

                      <p className="text-stone-600 text-xs font-light leading-relaxed line-clamp-4">
                        {featured.dek}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-stone-100 mt-10">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[10px] text-stone-700 font-extrabold uppercase tracking-wider">
                          By {featured.author?.name || "Caregiver Specialist"}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-primary uppercase tracking-widest group-hover:gap-3.5 transition-all duration-300">
                        <span>Begin Reading</span>
                        <Icon name="ArrowRight" size="sm" />
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* 3. Sticky Topic Navigator */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200/50 py-4.5 shadow-sm">
        <Container size="lg" padX="lg">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar scroll-smooth">
            <Link
              href={`/${kindAlias}`}
              className={`text-[9px] font-extrabold uppercase tracking-[0.2em] whitespace-nowrap px-4 py-2 rounded-xl transition-all ${!activeTopicSlug
                  ? 'bg-stone-900 text-stone-50 shadow-sm'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                }`}
            >
              All Articles
            </Link>
            {availableTopics.map(t => (
              <Link
                key={t.slug}
                href={`/${kindAlias}?topic=${t.slug}`}
                className={`text-[9px] font-extrabold uppercase tracking-[0.2em] whitespace-nowrap px-4 py-2 rounded-xl transition-all ${activeTopicSlug === t.slug
                    ? 'bg-stone-900 text-stone-50 shadow-sm'
                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                  }`}
              >
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {/* 4. Asymmetric Alternating Content Feed */}
      <Container size="lg" padX="lg" className="py-20">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {(activeTopicSlug ? posts : others).map((p, idx) => {
              // Create an asymmetric staggered card design
              const isLargeCard = idx % 4 === 0;

              return (
                <Link
                  key={p.databaseId}
                  href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                  className={`group block h-full ${isLargeCard ? "md:col-span-2" : "col-span-1"}`}
                >
                  <article className="flex flex-col h-full bg-white rounded-[2.25rem] border border-stone-200/40 hover:border-primary/25 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-500 overflow-hidden relative">

                    {/* Image Block */}
                    <div className={`relative overflow-hidden bg-stone-50 shrink-0 ${isLargeCard ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
                      {p.heroImage?.sourceUrl ? (
                        <img
                          src={p.heroImage.sourceUrl}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-104"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-stone-50 flex items-center justify-center">
                          <Icon name="BookOpen" size="sm" className="text-stone-300" />
                        </div>
                      )}

                      <div className="absolute top-4 left-4">
                        <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-primary shadow-sm border border-stone-100">
                          {p.readTimeMinutes} Min Read
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Typography */}
                    <div className="p-6 md:p-8 flex flex-col justify-between flex-grow pl-8">
                      <div>
                        <span className="text-[9px] text-stone-500 font-extrabold uppercase tracking-widest mb-3.5 block">
                          {p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                        </span>

                        <h3 className="font-display font-black text-lg md:text-xl text-stone-900 leading-snug hover:text-primary transition-colors tracking-tight line-clamp-2">
                          {p.title}
                        </h3>

                        {p.dek && (
                          <p className="text-stone-600 text-xs font-light leading-relaxed mt-3 line-clamp-3">
                            {p.dek}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-5 border-t border-stone-100 mt-8">
                        <span className="text-[10px] text-stone-700 font-bold uppercase tracking-wider">
                          By {p.author?.name || "Caregiver Expert"}
                        </span>

                        <div className="shrink-0">
                          <TopicChips topics={p.topics} linkable={false} size="xs" />
                        </div>
                      </div>
                    </div>

                  </article>
                </Link>
              );
            })}
          </div>
        ) : (
          <Surface variant="muted" pad="2xl" radius="xl" className="text-center border border-stone-200 bg-white/40 max-w-[34rem] mx-auto py-16">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-xl mb-4 mx-auto">
              📭
            </div>
            <Heading level={2} size="md" className="font-display font-black text-stone-850">Under Construction</Heading>
            <Text color="muted" className="text-xs mt-1.5 font-light">We are currently curating more insights and caregiver wisdom for this topic stream.</Text>
          </Surface>
        )}
      </Container>
    </main>
  );
}

/** Renders the brand-specific editorial article view for Trusted Senior Care. */
export function TrustedSeniorCareBlogPost({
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
    <article className="bg-white text-stone-800 font-sans antialiased">
      {/* SEO Schema Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* 1. Stunning Centered Cinema-Style Background Cover Hero */}
      <section
        className="relative min-h-[30rem] lg:min-h-[35rem] flex items-center bg-stone-950 overflow-hidden py-8 lg:py-16"
        style={{
          '--color-text': '#ffffff',
          '--color-text-muted': '#e7e5e4',
          '--color-surface-muted': 'rgba(255, 255, 255, 0.12)',
          '--color-border': 'rgba(255, 255, 255, 0.18)',
          '--brand-color-text': '#ffffff',
          '--brand-color-text-muted': '#e7e5e4',
          '--brand-color-surface-muted': 'rgba(255, 255, 255, 0.12)',
          '--brand-color-border': 'rgba(255, 255, 255, 0.18)',
        } as React.CSSProperties}
      >

        {/* Full-width visual background block */}
        <div className="absolute inset-0 z-0">
          {post.heroImage?.sourceUrl ? (
            <img
              src={post.heroImage.sourceUrl}
              alt=""
              className="w-full h-full object-cover opacity-30 scale-102"
            />
          ) : (
            <div className="w-full h-full bg-stone-900" />
          )}
          {/* Deep dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent" />
        </div>

        <Container size="lg" padX="lg" className="relative z-10 w-full">
          <div className="max-w-[48rem] space-y-6 text-left">

            {/* Meta Tags Row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-primary text-primary-fg font-black uppercase text-[8px] tracking-[0.25em] px-4.5 py-1.5 rounded-full shadow-sm">
                {post.kindSlug || "insight"}
              </span>
              <TopicChips topics={post.topics} size="sm" />
            </div>

            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white leading-[1.3] tracking-tight">
              {post.title}
            </h1>

            {post.dek && (
              <p className="text-stone-200 text-sm md:text-base font-light leading-relaxed max-w-[42rem] border-l-2 border-primary pl-4 italic">
                "{post.dek}"
              </p>
            )}

            {/* Byline Row */}
            <div className="pt-6 border-t border-stone-800 flex flex-wrap gap-4 items-center">
              <Byline
                author={post.author}
                reviewer={post.reviewer}
                readTimeMinutes={post.readTimeMinutes}
                lastUpdatedAt={post.lastUpdatedAt || post.modified}
              />
            </div>

          </div>
        </Container>
      </section>

      {/* 2. Main Content Container */}
      <Container size="lg" padX="lg" className="py-10 lg:py-20 relative z-20">
        <div className="grid gap-12 lg:grid-cols-[22rem_1fr]">

          {/* Left Column: Dynamic Editorial Side Deck on Desktop, bottom on Mobile */}
          <aside className="space-y-8 order-2 lg:order-1">
            <div className="sticky top-[8rem] space-y-8">

              {/* Author Info widget */}
              {post.author && (
                <Surface variant="default" className="bg-[#FAF9F5] border border-stone-200/50 p-6 rounded-3xl shadow-sm">
                  <Stack direction="column" gap="md">
                    <div className="flex items-center gap-4">
                      {post.author.photo?.sourceUrl ? (
                        <img
                          src={post.author.photo.sourceUrl}
                          alt={post.author.name}
                          className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center shrink-0 border">
                          <Icon name="User" size="sm" className="text-stone-400" />
                        </div>
                      )}
                      <div>
                        <h2 className="text-xs font-black text-stone-900 leading-none">{post.author.name}</h2>
                        <span className="text-[9px] text-stone-500 font-extrabold uppercase tracking-widest block mt-1.5">Senior Care Expert</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                      {post.author.bio || "Bringing professional healthcare coordination, empathy, and advocacy experience to support local families."}
                    </p>
                  </Stack>
                </Surface>
              )}

              {/* Table of Contents Box */}
              <Surface variant="default" className="bg-white border border-stone-200/50 p-6 rounded-3xl shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4 block">In This Article</span>
                <TableOfContents toc={toc} />
              </Surface>

              {/* Social sharing links */}
              <Surface variant="default" className="bg-white border border-stone-200/50 p-6 rounded-3xl shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-600 mb-4 block">Spread The Knowledge</span>
                <ShareButtons title={post.title} url={pageUrl} />
              </Surface>

            </div>
          </aside>

          {/* Right Column: Article Body on Desktop, top on Mobile */}
          <main className="min-w-0 order-1 lg:order-2 space-y-12">
            {/* Prose layout with customized style properties */}
            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />

            {/* dynamic Faqs */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12 border-t border-stone-150 pt-12">
                <h2 className="font-display font-black text-xl text-stone-900 mb-6 uppercase tracking-wider">Frequently Asked Questions</h2>
                <FaqAccordion faqs={post.faqs} />
              </div>
            )}
          </main>

        </div>
      </Container>

      {/* 3. Related Posts Segment */}
      {related.length > 0 && (
        <Surface variant="muted" className="border-t border-stone-200/50 mt-8 lg:mt-16 bg-[#FAF9F5] py-10 lg:py-20">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
              <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 mb-12">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">Read Next</span>
                  <Heading level={2} className="font-display font-black text-2xl sm:text-3xl text-stone-950 tracking-tight leading-none">
                    More Expert Care Guidance
                  </Heading>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    Continue your learning with our clinical care insights and handbooks.
                  </p>
                </div>
              </div>

              <Grid columns="3" gap="xl">
                {related.map(p => (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block h-full">
                    <Stack direction="column" gap="lg" className="h-full">
                      <div className="aspect-[16/10] rounded-[2rem] overflow-hidden bg-white border border-stone-200/40 shadow-sm group-hover:shadow-md transition-all duration-300">
                        {p.heroImage?.sourceUrl && (
                          <img src={p.heroImage.sourceUrl} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-103" />
                        )}
                      </div>
                      <Stack direction="column" gap="sm" className="flex-1 pl-4">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">{p.author?.name || "Editorial"}</span>
                          <span className="text-[9px] text-stone-600 font-medium">{p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}</span>
                        </div>
                        <h3 className="font-display font-black text-base text-stone-950 leading-snug group-hover:text-primary transition-colors tracking-tight line-clamp-2">
                          {p.title}
                        </h3>
                        {p.dek && (
                          <p className="text-stone-600 text-xs font-light line-clamp-2 leading-relaxed">
                            {p.dek}
                          </p>
                        )}
                      </Stack>
                    </Stack>
                  </Link>
                ))}
              </Grid>
            </Stack>
          </Container>
        </Surface>
      )}
    </article>
  );
}
