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
import { TopicChips } from "../../blog/topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { type BlogListProps, BlogPostProps } from "@/lib/brands/registry";

/** Renders the brand-specific magazine-style listing for Comfort Care. */
export function ComfortCareBlogList({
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
    <main className="bg-stone-50/30 min-h-screen text-stone-900 font-sans antialiased">
      {/* 1. Elegant Editorial Header Canvas */}
      <Surface variant="default" className="border-b border-stone-150 bg-gradient-to-b from-sky-50/40 via-white to-white py-20 relative overflow-hidden" pad="none">
        {/* Soft elegant backing light */}
        <div className="absolute top-[-10rem] right-[-10rem] w-[30rem] h-[30rem] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <Container size="lg" padX="lg" className="relative z-10">
          <div className="max-w-[48rem] space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/15 rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest font-semibold">Comfort Care Journal</Text>
            </div>
            <Heading level={1} className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-stone-900 tracking-tight leading-[1.1]">
              {activeTopic ? activeTopic.name : <>Specialized Guidance & <br /><span className="text-primary italic font-serif">Care Insights</span></>}
            </Heading>
            <Text className="text-sm md:text-base text-stone-600 leading-relaxed max-w-[36rem] font-light mt-2">
              {activeTopic
                ? `Discover our dynamic care resources and expert support focused on ${activeTopic.name.toLowerCase()}.`
                : "Empowering families and caregivers with specialized medical resources, clinical expertise, and real support to improve quality of life."}
            </Text>
          </div>
        </Container>
      </Surface>

      {/* 2. Sticky Topic Navigator */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-100 py-4 shadow-sm">
        <Container size="lg" padX="lg">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar scroll-smooth">
            <Link
              href={`/${kindAlias}`}
              className={`text-xs font-bold uppercase tracking-wider whitespace-nowrap px-5 py-2.5 rounded-full transition-all duration-300 ${!activeTopicSlug
                  ? 'bg-primary text-white shadow-md shadow-primary/15'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
            >
              All Topics
            </Link>
            {availableTopics.map(t => (
              <Link
                key={t.slug}
                href={`/${kindAlias}?topic=${t.slug}`}
                className={`text-xs font-bold uppercase tracking-wider whitespace-nowrap px-5 py-2.5 rounded-full transition-all duration-300 ${activeTopicSlug === t.slug
                    ? 'bg-primary text-white shadow-md shadow-primary/15'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                  }`}
              >
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {/* 3. Featured Spotlight Article */}
      {featured && !activeTopicSlug && (
        <section className="py-12 relative z-10 bg-white">
          <Container size="lg" padX="lg">
            <Link href={`/${getAlias(featured.kindSlug)}/${featured.slug}`} className="group block">
              <div className="bg-stone-50/50 rounded-[2.5rem] border border-stone-100/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.06)] hover:translate-y-[-4px] transition-all duration-500 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] items-stretch">
                  {/* Left Side: Image Block */}
                  <div className="min-h-[22rem] lg:min-h-auto relative overflow-hidden bg-stone-100">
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
                    {/* Floating Featured Tag */}
                    <div className="absolute top-6 left-6">
                      <span className="bg-stone-900/90 text-stone-50 font-black uppercase text-[9px] tracking-[0.25em] px-4 py-1.5 rounded-full shadow-md backdrop-blur-sm">
                        Featured Resource
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Info & Typography */}
                  <div className="p-8 sm:p-12 flex flex-col justify-between pl-8 lg:pl-12 bg-white">
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-400">
                        <span>{featured.readTimeMinutes} Min Read</span>
                        <span>•</span>
                        <span>{featured.date ? new Date(featured.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}</span>
                      </div>

                      <h2 className="font-display font-black text-2xl sm:text-3xl text-stone-900 leading-snug tracking-tight group-hover:text-primary transition-colors">
                        {featured.title}
                      </h2>

                      <p className="text-stone-600 text-sm font-light leading-relaxed line-clamp-4">
                        {featured.dek}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-stone-100 mt-10">
                      <span className="text-xs text-stone-700 font-bold uppercase tracking-wider">
                        By {featured.author?.name || "Care Advisor"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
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

      {/* 4. Asymmetric Content Grid Feed */}
      <Container size="lg" padX="lg" className="py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_22rem] gap-12 lg:gap-16 items-start">
          
          {/* Main Feed Column (Left) */}
          <div className="space-y-12">
            {/* Section heading: keeps the card <h3>s from skipping a level when
                the featured spotlight is hidden (topic filter) or the feed is empty. */}
            <h2 className="sr-only">
              {activeTopic
                ? `${activeTopic.name} resources`
                : `Latest ${kindAlias === "caregivers" ? "caregiver stories" : "care guides"}`}
            </h2>
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {(activeTopicSlug ? posts : others).map((p) => (
                  <Link
                    key={p.databaseId}
                    href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                    className="group block h-full"
                  >
                    <article className="flex flex-col h-full bg-white rounded-[2rem] border border-stone-100 hover:border-primary/20 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-500 overflow-hidden relative">
                      {/* Image Block */}
                      <div className="relative overflow-hidden bg-stone-50 shrink-0 aspect-[16/10]">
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
                          <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-primary shadow-sm border border-stone-50">
                            {p.readTimeMinutes} Min Read
                          </span>
                        </div>
                      </div>

                      {/* Metadata & Typography */}
                      <div className="p-6 flex flex-col justify-between flex-grow">
                        <div className="space-y-3">
                          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest block">
                            {p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                          </span>
                          <h3 className="font-display font-black text-lg md:text-xl text-stone-900 leading-snug group-hover:text-primary transition-colors tracking-tight line-clamp-2">
                            {p.title}
                          </h3>
                          {p.dek && (
                            <p className="text-stone-600 text-xs font-light leading-relaxed line-clamp-3">
                              {p.dek}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-5 border-t border-stone-100 mt-6">
                          <span className="text-[10px] text-stone-500 font-bold uppercase tracking-wider">
                            By {p.author?.name || "Care Advisor"}
                          </span>
                          <div className="shrink-0">
                            <TopicChips topics={p.topics} linkable={false} size="xs" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            ) : (
              <Surface variant="muted" pad="2xl" radius="xl" className="text-center border border-stone-100 bg-white/40 max-w-[34rem] mx-auto py-16">
                <div className="w-16 h-16 rounded-full bg-stone-50 flex items-center justify-center text-xl mb-4 mx-auto">
                  📭
                </div>
                <Heading level={2} size="sm" className="font-display font-black text-stone-850">Preparing Resources</Heading>
                <Text color="muted" className="text-xs mt-1.5 font-light">Our clinical and advisory teams are preparing expert caregiver resources for this topic.</Text>
              </Surface>
            )}
          </div>

          {/* Sidebar Column (Right) */}
          <aside className="space-y-8 lg:sticky lg:top-24">
            {/* Direct Consultation Widget */}
            <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-[2rem] p-8 border border-primary/15 relative overflow-hidden shadow-sm shadow-primary/5">
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
              <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                  <Icon name="PhoneCall" size="md" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-stone-900 leading-tight">Need Immediate Guidance?</h3>
                  <p className="text-stone-600 text-xs font-light leading-relaxed">
                    Speak with a Comfort Care advisor today. We can help you navigate local care options and schedule a free in-home assessment.
                  </p>
                </div>
                <div className="space-y-3">
                  <Button variant="solid" size="md" radius="md" className="w-full text-center bg-primary text-white hover:bg-primary-hover shadow-md shadow-primary/10 transition-all duration-300" href="/contact">
                    Get an Assessment
                  </Button>
                  {brand.contactPhone && (
                    <Link
                      href={`tel:${brand.contactPhone.replace(/\D/g, "")}`}
                      className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-primary hover:underline"
                    >
                      <Icon name="Phone" size="sm" />
                      <span>{brand.contactPhone}</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Trending Topics Widget */}
            <Surface variant="default" className="bg-white border border-stone-100 p-8 rounded-[2rem] shadow-sm" pad="none">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900">Explore by Category</h3>
                <div className="flex flex-wrap gap-2 pt-2">
                  {availableTopics.map(t => (
                    <Link
                      key={t.slug}
                      href={`/${kindAlias}?topic=${t.slug}`}
                      className={`text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg border transition-all duration-300 ${activeTopicSlug === t.slug
                          ? "bg-primary border-primary text-white"
                          : "bg-white border-stone-100 text-stone-600 hover:border-stone-300 hover:text-stone-800"
                        }`}
                    >
                      {t.name}
                    </Link>
                  ))}
                </div>
              </div>
            </Surface>
          </aside>
        </div>
      </Container>
    </main>
  );
}

/** Renders the brand-specific editorial article view for Comfort Care. */
export function ComfortCareBlogPost({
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
    <main className="bg-white text-stone-900 font-sans antialiased">
      {/* SEO Schema Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* 1. Elegant Editorial Header (Raed-Style: Light, Airy, Modern) */}
      <Surface pad="none" variant="default" className="border-b border-stone-100 py-16 lg:py-24 bg-white relative overflow-hidden">
        {/* Soft backing light using primary theme tint */}
        <div className="absolute top-[-10rem] right-[-10rem] w-[30rem] h-[30rem] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <Container size="lg" padX="lg" className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <Stack direction="column" gap="lg" className="space-y-6">
              {/* Meta Tags Row */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-primary">
                <span className="bg-primary/10 px-3 py-1 rounded text-[10px] font-extrabold">
                  {post.kindSlug || "insight"}
                </span>
                <span>/</span>
                <TopicChips topics={post.topics} size="sm" />
              </div>

              <Heading level={1} className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-tight leading-tight">
                {post.title}
              </Heading>

              {post.dek && (
                <p className="text-stone-600 text-base md:text-lg font-light leading-relaxed pl-4 border-l-2 border-primary/30 italic">
                  "{post.dek}"
                </p>
              )}

              {/* Byline Row */}
              <div className="pt-6 border-t border-stone-100 flex flex-wrap gap-4 items-center">
                <Byline
                  author={post.author}
                  reviewer={post.reviewer}
                  readTimeMinutes={post.readTimeMinutes}
                  lastUpdatedAt={post.lastUpdatedAt || post.modified}
                />
              </div>
            </Stack>

            <div className="relative">
              {post.heroImage?.sourceUrl ? (
                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border border-stone-100 bg-stone-50 group">
                  <img
                    src={post.heroImage.sourceUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] rounded-[2.5rem] bg-stone-50 border border-stone-100 flex items-center justify-center">
                  <Icon name="BookOpen" size="lg" className="text-stone-300" />
                </div>
              )}
            </div>
          </div>
        </Container>
      </Surface>

      {/* 2. Main Content Grid (Left Column: Sticky Sidebar, Right Column: Article Content) */}
      <Container size="lg" padX="lg" className="py-16 lg:py-24 relative z-20">
        <div className="grid gap-12 lg:grid-cols-[20rem_1fr] items-start">

          {/* Left Column: Sidebar widgets (Table of Contents, Author, Share - Sticky) */}
          <aside className="space-y-8 lg:sticky lg:top-24 order-2 lg:order-1">
            {/* Table of Contents Box */}
            <Surface variant="default" className="bg-white border border-stone-100 p-8 rounded-[2rem] shadow-sm" pad="none">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-4 block">In This Article</span>
              <TableOfContents toc={toc} />
            </Surface>

            {/* Author Info widget */}
            {post.author && (
              <Surface variant="default" className="bg-stone-50/50 border border-stone-100 p-8 rounded-[2rem] shadow-sm" pad="none">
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
                      <span className="text-[9px] text-stone-400 font-bold uppercase tracking-widest block mt-1.5">Care Advisor</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-stone-600 font-light leading-relaxed">
                    {post.author.bio || "Dedicated to providing palliative and comfort care insights to improve family wellbeing and health advocacy."}
                  </p>
                </Stack>
              </Surface>
            )}

            {/* Social sharing links */}
            <Surface variant="default" className="bg-white border border-stone-100 p-8 rounded-[2rem] shadow-sm" pad="none">
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4 block">Share Article</span>
              <ShareButtons title={post.title} url={pageUrl} />
            </Surface>
          </aside>

          {/* Right Column: Article Body */}
          <main className="min-w-0 order-1 lg:order-2 space-y-12 max-w-[44rem] lg:pl-6">
            {/* Prose layout with customized style properties */}
            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />

            {/* dynamic Faqs */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12 border-t border-stone-100 pt-12">
                <h3 className="font-display font-black text-xl text-stone-900 mb-6 uppercase tracking-wider">Common Questions</h3>
                <FaqAccordion faqs={post.faqs} />
              </div>
            )}
          </main>

        </div>
      </Container>

      {/* 3. Related Posts Segment */}
      {related.length > 0 && (
        <Surface variant="muted" className="border-t border-stone-100 bg-stone-50/40 py-16 lg:py-24" pad="none">
          <Container size="lg" padX="lg">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
              {/* Header Details */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/15 rounded-full px-4 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Read Next</span>
                </div>
                <Heading level={2} className="font-display font-black text-2xl sm:text-3xl text-stone-950 tracking-tight leading-tight">
                  More Specialized Care Insights
                </Heading>
                <p className="text-sm text-stone-550 font-light leading-relaxed">
                  Continue learning with our handbooks, journals, and caregiver guides.
                </p>
              </div>

              {/* Horizontal List Items */}
              <div className="space-y-6">
                {related.map(p => (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block">
                    <div className="flex gap-6 p-5 rounded-[2rem] bg-white border border-stone-100/80 shadow-sm hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 items-center">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 relative bg-stone-50">
                        {p.heroImage?.sourceUrl ? (
                          <img src={p.heroImage.sourceUrl} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                          <div className="absolute inset-0 bg-stone-50 flex items-center justify-center">
                            <Icon name="BookOpen" size="md" className="text-stone-300" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-1.5 flex-grow min-w-0">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                          <span>{p.author?.name || "Care Advisor"}</span>
                          <span>•</span>
                          <span>{p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}</span>
                        </div>
                        <h3 className="font-display font-black text-sm text-stone-950 leading-snug group-hover:text-primary transition-colors tracking-tight line-clamp-2">
                          {p.title}
                        </h3>
                      </div>
                      <div className="shrink-0 p-2.5 rounded-full bg-stone-50 text-stone-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                        <Icon name="ArrowRight" size="sm" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </Surface>
      )}
    </main>
  );
}
