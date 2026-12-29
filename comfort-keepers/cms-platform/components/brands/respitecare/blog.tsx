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
import { a11yTheme } from "./theme";
import { TableOfContents } from "../../blog/table-of-contents";
import { FaqAccordion } from "../../blog/faq-accordion";
import { AuthorBioCard } from "../../blog/author-bio-card";
import { TopicChips } from "../../blog/topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import type { BlogListProps, BlogPostProps } from "@/lib/brands/registry";

/** Renders the brand-specific magazine-style listing for Respite Care. */
export function RespiteCareBlogList({
  posts,
  availableTopics,
  activeTopicSlug,
  kindAlias,
}: BlogListProps) {
  const activeTopic = activeTopicSlug
    ? availableTopics.find((t) => t.slug === activeTopicSlug) ?? null
    : null;
    
  const [featured, ...others] = posts;

  return (
    <main style={a11yTheme} className="bg-slate-50 min-h-screen">
      {/* Editorial Header: Dynamic title based on selected topic + description. */}
      <Surface variant="muted" pad="2xl" className="border-b bg-white">
         <Container size="lg" padX="lg">
            <Stack direction="column" gap="md" className="max-w-[48rem]">
               <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.2em]">Respite Insights</Text>
               <Heading level={1} size="display" weight="bold">
                  {activeTopic ? activeTopic.name : "Resources for Caregivers"}
               </Heading>
               <Text size="lg" color="muted" className="leading-relaxed">
                  {activeTopic 
                    ? `Deep dives and practical advice regarding ${activeTopic.name.toLowerCase()}.`
                    : "Expert guides, real-life stories, and the support you need to maintain your own well-being while caring for others."}
               </Text>
            </Stack>
         </Container>
      </Surface>

      {/* Enhanced Magazine Hero: 100% Match for the "Modern POS" floating card UI. */}
      {featured && !activeTopicSlug && (
        <section className="py-2xl relative overflow-hidden">
          {/* Geometric Tech Background Pattern */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(30deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(150deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(30deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(150deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(60deg, #3b82f6 25%, transparent 25.5%, transparent 75%, #3b82f6 75.5%, #3b82f6), linear-gradient(60deg, #3b82f6 25%, transparent 25.5%, transparent 75%, #3b82f6 75.5%, #3b82f6)', backgroundSize: '80px 140px' }} />
          
          <Container size="lg" padX="lg" className="relative z-10">
            <Link href={`/${kindAlias}/${featured.slug}`} className="group block">
              <Surface variant="default" pad="xl" radius="2xl" className="bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-100 hover:shadow-[0_60px_120px_-20px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-2xl items-center">
                  
                  {/* Left Side: Image Card */}
                  <div className="flex-1 w-full lg:w-1/2">
                    <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl bg-muted relative border border-slate-100">
                      {featured.heroImage?.sourceUrl && (
                        <img 
                          src={featured.heroImage.sourceUrl} 
                          alt="" 
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                        />
                      )}
                      <div className="absolute top-6 left-6">
                         <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                            <Text size="xs" weight="bold" color="primary" className="uppercase tracking-widest">Guide</Text>
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Typography matching target UI */}
                  <Stack direction="column" gap="lg" className="w-full lg:w-1/2 justify-center lg:pl-xl">
                    <Stack direction="row" gap="sm" align="center">
                      <div className="bg-blue-600 px-3 py-1 rounded-full">
                        <Text size="xs" weight="bold" className="text-white">News!</Text>
                      </div>
                      <div className="bg-slate-100 px-3 py-1 rounded-full">
                        <Text size="xs" weight="bold" color="muted" style={{ color: "var(--brand-muted-text-strong)" }}>
                          {featured.readTimeMinutes} mins read
                        </Text>
                      </div>
                    </Stack>

                    <Heading level={2} size="xl" weight="bold" className="leading-[1.1] text-slate-900 tracking-tight">
                      {featured.title}
                    </Heading>
                    
                    <Text size="md" color="muted" className="line-clamp-3 leading-relaxed text-slate-500 font-medium">
                      {featured.dek}
                    </Text>
                    
                    <div className="flex items-center gap-2 text-blue-600 font-extrabold group-hover:gap-4 transition-all duration-300">
                      <Text size="md">Read More</Text>
                      <Icon name="ArrowRight" size="sm" />
                    </div>
                  </Stack>

                </div>
              </Surface>
            </Link>
          </Container>
        </section>
      )}

      {/* Topic Navigator: Sticky bar with blurred glass effect for effortless filtering. */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b py-4">
        <Container size="lg" padX="lg">
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar scroll-smooth">
            <Link href={`/${kindAlias}`} className={`text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap ${!activeTopicSlug ? 'text-primary' : 'text-muted hover:text-text'}`}>All Resources</Link>
            {availableTopics.map(t => (
              <Link key={t.slug} href={`/${kindAlias}?topic=${t.slug}`} className={`text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${activeTopicSlug === t.slug ? 'text-primary' : 'text-muted hover:text-text'}`}>
                {t.name}
              </Link>
            ))}
          </div>
        </Container>
      </nav>

      {/* Content Feed: A 3-column card grid highlighting readability and visual breathing room. */}
      <Container size="lg" padX="lg" className="py-2xl">
        {posts.length > 0 ? (
          <Grid columns="3" gap="xl">
            {(activeTopicSlug ? posts : others).map((p) => (
              <Link key={p.databaseId} href={`/${kindAlias}/${p.slug}`} className="group block h-full">
                <Stack direction="column" gap="lg" className="h-full">
                  <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-white relative border shadow-sm group-hover:shadow-md transition-shadow">
                    {p.heroImage?.sourceUrl && (
                      <img src={p.heroImage.sourceUrl} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    )}
                  </div>
                  <Stack direction="column" gap="sm" className="flex-1">
                    <Stack direction="row" gap="xs" align="center" wrap>
                      <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">
                        {p.readTimeMinutes} min read
                      </Text>
                      <Text size="xs" color="muted">•</Text>
                      <Text size="xs" color="muted">{p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}</Text>
                    </Stack>
                    <Heading level={2} size="md" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {p.title}
                    </Heading>
                    <Text size="sm" color="muted" className="line-clamp-2 leading-relaxed">{p.dek}</Text>
                    <div className="mt-auto pt-2">
                       <TopicChips topics={p.topics} linkable={false} size="xs" />
                    </div>
                  </Stack>
                </Stack>
              </Link>
            ))}
          </Grid>
        ) : (
          <Surface variant="muted" pad="2xl" radius="xl" className="text-center border-2 border-dashed">
            <Text color="muted">We are currently curating more insights for this topic.</Text>
          </Surface>
        )}
      </Container>
    </main>
  );
}

/** Renders the brand-specific editorial article view for Respite Care with a premium floating card hero. */
export function RespiteCareBlogPost({
  brand,
  post,
  related,
  kindAlias,
}: BlogPostProps) {
  const pageUrl = `https://${brand.domain}/${kindAlias}/${post.slug}`;
  const schema = buildBlogPostSchema({ brand, post, pageUrl, kindAlias });
  const { html: bodyWithIds, toc } = extractToc(post.body || "");

  return (
    <main className="bg-white pb-2xl">
      {/* SEO Schema Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Enhanced Editorial Hero: Split layout inside a floating card. */}
      <section className="py-2xl relative overflow-hidden bg-slate-50">
        {/* Geometric Tech Background Pattern */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(30deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(150deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(30deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(150deg, #3b82f6 12%, transparent 12.5%, transparent 87%, #3b82f6 87.5%, #3b82f6), linear-gradient(60deg, #3b82f6 25%, transparent 25.5%, transparent 75%, #3b82f6 75.5%, #3b82f6), linear-gradient(60deg, #3b82f6 25%, transparent 25.5%, transparent 75%, #3b82f6 75.5%, #3b82f6)', backgroundSize: '80px 140px' }} />
        
        <Container size="lg" padX="lg" className="relative z-10">
          <Surface variant="default" pad="xl" radius="2xl" className="bg-white shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-100">
            <div className="flex flex-col lg:flex-row gap-2xl items-center">
              
              {/* Left Side: Floating Hero Image Card */}
              <div className="flex-1 w-full lg:w-1/2">
                <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl bg-muted relative border border-slate-100">
                  {post.heroImage?.sourceUrl && (
                    <img 
                      src={post.heroImage.sourceUrl} 
                      alt={post.heroImage.altText || ""} 
                      className="absolute inset-0 w-full h-full object-cover" 
                    />
                  )}
                  <div className="absolute top-6 left-6">
                     <div className="bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
                        <Text size="xs" weight="bold" color="primary" className="uppercase tracking-widest">{post.kindSlug}</Text>
                     </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Article Metadata & Title */}
              <Stack direction="column" gap="lg" className="w-full lg:w-1/2 justify-center lg:pl-xl text-left">
                <div className="flex flex-wrap gap-2">
                   <TopicChips topics={post.topics} size="sm" />
                </div>

                <Heading level={1} size="display" weight="bold" className="leading-[1.1] text-slate-900 tracking-tight">
                  {post.title}
                </Heading>
                
                {post.dek && (
                  <Text size="lg" color="muted" className="leading-relaxed text-slate-500 font-medium italic">
                    "{post.dek}"
                  </Text>
                )}

                <div className="pt-8 border-t border-slate-100">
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

      {/* NEW Layout Structure: 3-Column Magazine Feel with Sidebar on the RIGHT */}
      <Container size="lg" padX="lg" className="py-2xl">
        <div className="grid gap-2xl lg:grid-cols-[1fr_22rem]">
          
          {/* Main Narrative (Left/Center) */}
          <Stack direction="column" gap="2xl" className="min-w-0">
            <div className="prose-blog" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />
            
            <div className="mt-xl">
               <FaqAccordion faqs={post.faqs} />
            </div>
          </Stack>

          {/* New Right Sidebar: Floating Utility Stack */}
          <aside>
            <div className="sticky top-[8rem] space-y-xl">
              
              {/* Quick Author Insight Card */}
              {post.author && (
                <Surface variant="muted" pad="lg" radius="xl" className="bg-slate-50 border border-slate-100 shadow-sm">
                   <Stack direction="column" gap="md">
                      <div className="flex items-center gap-4">
                         {post.author.photo?.sourceUrl && (
                           <img src={post.author.photo.sourceUrl} alt="" className="w-14 h-14 rounded-full border-2 border-white shadow-sm object-cover" />
                         )}
                         <Stack direction="column" className="gap-0">
                            <Text size="sm" weight="bold" className="text-slate-900">{post.author.name}</Text>
                            <Text size="xs" color="muted" style={{ color: "var(--brand-muted-text-strong)" }}>Expert Contributor</Text>
                         </Stack>
                      </div>
                      <Text size="xs" className="leading-relaxed text-slate-500 line-clamp-3">
                         {post.author.bio || "Leading the way in compassionate care and family support strategies."}
                      </Text>
                   </Stack>
                </Surface>
              )}

              {/* Enhanced Table of Contents Card */}
              <Surface variant="default" pad="lg" radius="xl" className="bg-white border border-slate-100 shadow-sm">
                 <Text size="sm" weight="bold" className="mb-4 block uppercase tracking-widest text-primary">In This Article</Text>
                 <TableOfContents toc={toc} />
              </Surface>

              {/* Minimalist Share Card */}
              <Surface variant="default" pad="lg" radius="xl" className="bg-white border border-slate-100 shadow-sm">
                 <Text size="sm" weight="bold" className="mb-4 block uppercase tracking-widest text-muted">Spread the Word</Text>
                 <ShareButtons title={post.title} url={pageUrl} />
              </Surface>

            </div>
          </aside>
        </div>
      </Container>

      {/* Discovery Section: Related articles at the footer */}
      {related.length > 0 && (
        <Surface variant="muted" pad="2xl" className="border-t mt-2xl bg-white">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
              <div className="flex justify-between items-end mb-8">
                 <Stack direction="column" gap="xs">
                    <Heading level={2} size="xl" weight="bold" className="text-slate-900">Our Recent Articles</Heading>
                    <Text size="sm" color="muted">Stay Informed with Our Latest Insights</Text>
                 </Stack>
                 <div className="flex gap-3">
                    <span aria-hidden="true" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors text-slate-400">
                       <Icon name="ArrowLeft" size="sm" />
                    </span>
                    <span aria-hidden="true" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors text-slate-400">
                       <Icon name="ArrowRight" size="sm" />
                    </span>
                 </div>
              </div>

              <Grid columns="3" gap="xl">
                {related.map(p => (
                  <Link key={p.databaseId} href={`/${canonicalAliasForKind(brand, p.kindSlug) ?? kindAlias}/${p.slug}`} className="group block h-full">
                    <Stack direction="column" gap="lg" className="h-full">
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm group-hover:shadow-md transition-shadow">
                        {p.heroImage?.sourceUrl && <img src={p.heroImage.sourceUrl} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />}
                      </div>
                      <Stack direction="column" gap="sm" className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <Text size="xs" weight="bold" color="primary" className="font-semibold uppercase tracking-wider">{p.author?.name || "Editorial"}</Text>
                           <Text size="xs" color="muted" className="font-medium">{p.date ? new Date(p.date).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' }) : ""}</Text>
                        </div>
                        <Heading level={3} size="md" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2 leading-snug text-slate-900">
                           {p.title}
                        </Heading>
                        {p.dek && (
                           <Text size="sm" color="muted" className="line-clamp-2 leading-relaxed text-slate-500 font-medium">
                              {p.dek}
                           </Text>
                        )}
                        <div className="pt-4 flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all duration-300 mt-auto">
                           <Text size="sm">Read More</Text>
                           <Icon name="ArrowRight" size="sm" />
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
