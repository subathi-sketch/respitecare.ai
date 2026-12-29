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

/** Renders the brand-specific magazine-style listing for Senior Companion Care. */
export function SeniorCompanionCareBlogList({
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
    <main className="bg-[#FFFDFB] min-h-screen text-stone-800 font-sans antialiased">
      {/* 1. Asymmetrical Warm Humanist Welcome Header */}
      <Surface variant="default" className="bg-gradient-to-br from-[#FAF5EF] via-[#FFFDFB] to-transparent border-b border-stone-200/40 py-20 relative overflow-hidden">
        {/* Soft elegant ambient glows */}
        <div className="absolute top-[-10rem] left-[-5rem] w-[35rem] h-[35rem] rounded-full bg-primary/3 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10rem] right-[-5rem] w-[30rem] h-[30rem] rounded-full bg-accent/3 blur-[120px] pointer-events-none" />
        
        <Container size="lg" padX="lg" className="relative z-10">
          <div className="max-w-[42rem] space-y-4">
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4.5 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
              Senior Companion Journal
            </span>
            <Heading level={1} className="font-display font-black text-4xl sm:text-5xl text-stone-900 tracking-tight leading-none">
              {activeTopic ? activeTopic.name : "Heartfelt Handbooks & Wellness Guides"}
            </Heading>
            <p className="text-sm text-stone-600 font-light leading-relaxed">
              {activeTopic 
                ? `Explore daily companionship advice, senior activities, and expert handbooks on ${activeTopic.name.toLowerCase()}.`
                : "Welcome to our local care collective. Browse storytelling from our expert companions, active senior transition guides, and emotional health support resources."}
            </p>
          </div>
        </Container>
      </Surface>

      {/* 2. Visual Split Highlight Spotlight Card */}
      {featured && !activeTopicSlug && (
        <section className="py-16 relative">
          <Container size="lg" padX="lg">
            <Link href={`/${getAlias(featured.kindSlug)}/${featured.slug}`} className="group block">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-stone-200/50 rounded-[3rem] p-8 md:p-12 shadow-sm hover:shadow-md transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-primary" />
                
                {/* Left Side: Giant organic crop image */}
                <div className="lg:col-span-7 aspect-[16/10] rounded-[2.5rem] overflow-hidden bg-stone-100 relative shadow-sm">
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
                  
                  {/* Floating Reading Badge */}
                  <div className="absolute bottom-6 left-6">
                    <span className="bg-primary text-primary-fg font-black uppercase text-[8px] tracking-[0.2em] px-4.5 py-2 rounded-full shadow-md">
                      🕐 {featured.readTimeMinutes} Min Read
                    </span>
                  </div>
                </div>

                {/* Right Side: Content Block */}
                <div className="lg:col-span-5 space-y-6 lg:pl-4">
                  <span className="text-[9px] text-stone-500 font-extrabold uppercase tracking-widest block">
                    Featured Guide · {featured.date ? new Date(featured.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                  </span>
                  
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-stone-900 leading-tight tracking-tight hover:text-primary transition-colors">
                    {featured.title}
                  </h2>
                  
                  <p className="text-stone-600 text-xs font-light leading-relaxed line-clamp-4">
                    {featured.dek}
                  </p>

                  <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-[10px] text-stone-600 font-bold uppercase tracking-wider">
                      Written by {featured.author?.name || "Companion Specialist"}
                    </span>
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest inline-flex items-center gap-1">
                      Read Story →
                    </span>
                  </div>
                </div>

              </div>
            </Link>
          </Container>
        </section>
      )}

      {/* 3. Sticky Topic Navigator */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-stone-200/40 py-4.5">
        <Container size="lg" padX="lg">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar scroll-smooth">
            <Link 
              href={`/${kindAlias}`} 
              className={`text-[9px] font-black uppercase tracking-[0.2em] whitespace-nowrap px-4.5 py-2.5 rounded-xl transition-all ${
                !activeTopicSlug 
                  ? 'bg-primary text-primary-fg shadow-sm' 
                  : 'text-stone-600 hover:text-stone-950 hover:bg-stone-50'
              }`}
            >
              All Articles
            </Link>
            {availableTopics.map(t => (
              <Link 
                key={t.slug} 
                href={`/${kindAlias}?topic=${t.slug}`} 
                className={`text-[9px] font-black uppercase tracking-[0.2em] whitespace-nowrap px-4.5 py-2.5 rounded-xl transition-all ${
                  activeTopicSlug === t.slug 
                    ? 'bg-primary text-primary-fg shadow-sm' 
                    : 'text-stone-600 hover:text-stone-955 hover:bg-stone-50'
                }`}
              >
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {/* 4. Warm Companion 3-Column Card Stack Grid */}
      <Container size="lg" padX="lg" className="py-10 lg:py-20">
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeTopicSlug ? posts : others).map((p) => (
              <Link 
                key={p.databaseId} 
                href={`/${getAlias(p.kindSlug)}/${p.slug}`} 
                className="group block h-full"
              >
                <article className="flex flex-col h-full bg-white rounded-[2.25rem] border border-stone-200/50 hover:border-primary/30 hover:shadow-xl hover:translate-y-[-4px] transition-all duration-500 overflow-hidden relative">
                  
                  {/* Aspect-video top image banner */}
                  <div className="aspect-[16/10] relative overflow-hidden bg-stone-100 shrink-0">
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
                      <span className="bg-white/95 backdrop-blur-sm border border-stone-200/50 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-primary shadow-sm">
                        {p.readTimeMinutes} Min Read
                      </span>
                    </div>
                  </div>

                  {/* Core Card Narrative content */}
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-grow pl-8">
                    <div>
                      <span className="text-[9px] text-stone-600 font-extrabold uppercase tracking-widest mb-3.5 block">
                        {p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}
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

                    {/* Card Profile details footer */}
                    <div className="flex items-center justify-between pt-5 border-t border-stone-100 mt-8">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon name="User" size="sm" className="text-primary" />
                        </div>
                        <span className="text-[10px] text-stone-600 font-bold">{p.author?.name || "Companion Caregiver"}</span>
                      </div>
                      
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
          <Surface variant="muted" pad="2xl" radius="xl" className="text-center border border-stone-200 bg-white/40 max-w-[34rem] mx-auto py-16">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-xl mb-4 mx-auto">
              📖
            </div>
            <Heading level={2} size="md" className="font-display font-black text-stone-850">Stream Empty</Heading>
            <Text color="muted" className="text-xs mt-1.5 font-light">We currently have no handbooks matching this category node. Please try another selection above.</Text>
          </Surface>
        )}
      </Container>
    </main>
  );
}

/** Renders the brand-specific editorial article view for Senior Companion Care. */
export function SeniorCompanionCareBlogPost({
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
    <article className="bg-[#FFFDFB] pb-8 lg:pb-24 text-stone-800 font-sans antialiased">
      {/* SEO Schema Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* 1. Large Typography Headline Cover Hero */}
      <section className="py-10 lg:py-20 relative overflow-hidden bg-gradient-to-b from-[#FAF5EF] to-transparent border-b border-stone-200/30">
        <Container size="lg" padX="lg" className="relative z-10">
          <div className="max-w-[46rem] space-y-6 text-left">
            
            {/* Tag Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-primary/10 border border-primary/20 text-primary font-black uppercase text-[8px] tracking-[0.25em] px-4.5 py-1.5 rounded-full shadow-sm">
                {post.kindSlug || "care guide"}
              </span>
              <TopicChips topics={post.topics} size="sm" />
            </div>

            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-stone-900 leading-tight tracking-tight">
              {post.title}
            </h1>
            
            {post.dek && (
              <p className="text-stone-600 text-sm md:text-base font-light leading-relaxed max-w-[42rem] italic">
                "{post.dek}"
              </p>
            )}

            {/* Author Credentials */}
            <div className="pt-6 border-t border-stone-200/50">
              <Byline 
                author={post.author} 
                reviewer={post.reviewer} 
                readTimeMinutes={post.readTimeMinutes}
                lastUpdatedAt={post.lastUpdatedAt || post.modified} 
              />
            </div>

          </div>

          {/* Floating Image Mask Container */}
          <div className="aspect-[21/9] rounded-[3rem] overflow-hidden bg-stone-100 relative mt-12 shadow-md border-4 border-white">
            {post.heroImage?.sourceUrl ? (
              <img 
                src={post.heroImage.sourceUrl} 
                alt={post.heroImage.altText || ""} 
                className="w-full h-full object-cover" 
              />
            ) : (
              <div className="w-full h-full bg-stone-50 flex items-center justify-center">
                <Icon name="BookOpen" size="lg" className="text-stone-300" />
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 2. Focused Single-Column Centered Body Layout */}
      <Container size="md" className="py-10 lg:py-20 relative z-20 max-w-[48rem] mx-auto">
        <div className="space-y-12">
          
          {/* Elegant Inline Table of Contents */}
          {toc.length > 0 && (
            <div className="bg-[#FAF5EF]/60 border border-stone-200/50 p-8 rounded-[2rem] mb-12 shadow-sm">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-4 block">Quick Chapter Guide</span>
              <TableOfContents toc={toc} />
            </div>
          )}

          {/* Main Story Narrative */}
          <main className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />
          
          {/* Inline dynamic FAQ accordion */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-12 border-t border-stone-200/50 pt-12">
              <h2 className="font-display font-black text-xl text-stone-900 mb-6 uppercase tracking-wider">Frequently Asked Questions</h2>
              <FaqAccordion faqs={post.faqs} />
            </div>
          )}

          {/* Warm Caregiver Expert Bio widget at Footer */}
          {post.author && (
            <div className="bg-[#FAF5EF] border border-stone-200/50 p-8 rounded-[2.5rem] mt-16 shadow-sm flex flex-col md:flex-row items-center gap-6">
              {post.author.photo?.sourceUrl ? (
                <img 
                  src={post.author.photo.sourceUrl} 
                  alt={post.author.name} 
                  className="w-16 h-16 rounded-full border border-stone-200/50 shadow-sm object-cover shrink-0 animate-pulse" 
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center shrink-0 border">
                  <Icon name="User" size="sm" className="text-stone-400" />
                </div>
              )}
              <div className="text-center md:text-left space-y-2 flex-1">
                <span className="text-[9px] text-stone-500 font-extrabold uppercase tracking-widest block">Written & Verified By</span>
                <h3 className="text-base font-black text-stone-900 leading-none">{post.author.name}</h3>
                <p className="text-[11px] text-stone-600 font-light leading-relaxed mt-2">
                  {post.author.bio || "Dedicated to providing local families with dynamic caregiver stories, expert handbooks, and clinical resources."}
                </p>
              </div>
            </div>
          )}

          {/* Social sharing widget centered at footer */}
          <div className="border-t border-stone-200/50 pt-8 mt-12 text-center space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-stone-600 block">Share This Care Story</span>
            <div className="flex justify-center">
              <ShareButtons title={post.title} url={pageUrl} />
            </div>
          </div>

        </div>
      </Container>

      {/* 3. Recommended Reading */}
      {related.length > 0 && (
        <Surface variant="muted" className="border-t border-stone-200/30 mt-8 lg:mt-16 bg-[#FAF5EF]/50 py-10 lg:py-20">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
              <div className="mb-12">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Wellness Stream</span>
                <Heading level={2} className="font-display font-black text-2xl sm:text-3xl text-stone-900 tracking-tight leading-none mt-2">
                  Recommended Companion Reading
                </Heading>
                <p className="text-xs text-stone-600 font-light leading-relaxed mt-1">
                  Continue reading stories and expert care strategies for your family.
                </p>
              </div>

              <Grid columns="3" gap="xl">
                {related.map(p => (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block h-full">
                    <Stack direction="column" gap="lg" className="h-full">
                      <div className="aspect-[16/10] rounded-[2rem] overflow-hidden bg-white border border-stone-200/50 shadow-sm group-hover:shadow-md transition-all duration-300">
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
