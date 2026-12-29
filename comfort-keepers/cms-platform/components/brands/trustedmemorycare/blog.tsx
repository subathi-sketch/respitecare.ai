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
import { TrustedMemoryCareTheme } from "./theme";
import { Byline } from "../../blog/byline";
import { ShareButtons } from "../../blog/share-buttons";
import { TableOfContents } from "../../blog/table-of-contents";
import { FaqAccordion } from "../../blog/faq-accordion";
import { AuthorBioCard } from "../../blog/author-bio-card";
import { TopicChips } from "../../blog/topic-chips";
import { buildBlogPostSchema } from "@/lib/seo/blog-schema";
import { extractToc } from "@/lib/blog/toc";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import type { BlogListProps, BlogPostProps } from "@/lib/brands/registry";

/** 
 * MEMORY CARE LISTING: "The Resource Library" 
 */
export function TrustedMemoryCareBlogList({
  posts,
  availableTopics,
  activeTopicSlug,
  kindAlias,
}: BlogListProps) {
  const featured = posts[0];
  const others = posts.slice(1);

  return (
    <main className="bg-white min-h-screen pb-2xl">
      <TrustedMemoryCareTheme />
      {/* Top Header Row */}
      <section className="bg-white pt-xl pb-lg border-b border-slate-100">
         <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
               <div className="flex justify-between items-center">
                  <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                     <Icon name="ArrowLeft" size="sm" />
                     <Text size="xs" weight="bold">Back to main site</Text>
                  </Link>
                  <div className="hidden lg:flex bg-slate-50 p-1 rounded-xl border border-slate-200 shadow-sm">
                     <input 
                        type="email" 
                        aria-label="Email address"
                        placeholder="Enter your email" 
                        className="bg-transparent px-4 py-2 text-xs text-slate-900 focus:outline-none min-w-[12rem]" 
                     />
                     <Button variant="solid" size="sm" radius="lg" className="bg-slate-900 hover:bg-slate-800 text-white border-none text-[10px] uppercase tracking-widest px-4">Subscribe</Button>
                  </div>
               </div>
               
               <Stack direction="column" gap="md">
                  <Heading level={1} size="xl" weight="bold" className="text-slate-900 tracking-tight">
                     Design and Product Journal
                  </Heading>
                  <Text size="sm" className="text-slate-500 max-w-[40rem] leading-relaxed">
                     The Untitled UI Journal features carefully selected good works from studios, designers, developers, product managers, and creators from all around the globe. Subscribe for new posts in your inbox.
                  </Text>
               </Stack>
            </Stack>
         </Container>
      </section>

      {/* Featured Article: Image -> Headline -> Info */}
      {featured && !activeTopicSlug && (
        <section className="bg-white py-2xl border-b border-slate-100">
           <Container size="lg" padX="lg">
              <Stack direction="column" gap="xl">
                 <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl relative border border-slate-100 bg-slate-50">
                    {featured.heroImage?.sourceUrl && (
                      <img src={featured.heroImage.sourceUrl} className="absolute inset-0 w-full h-full object-cover" alt="" />
                    )}
                 </div>

                 <Stack direction="column" gap="lg" className="max-w-[60rem]">
                    <Link href={`/${kindAlias}/${featured.slug}`} className="group">
                       <Heading level={2} size="xl" weight="bold" className="group-hover:text-primary transition-colors leading-[1.1] tracking-tight text-slate-900">
                         {featured.title}
                       </Heading>
                    </Link>
                    <Text size="lg" className="text-slate-500 leading-relaxed font-medium">
                       {featured.dek}
                    </Text>
                 </Stack>

                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-lg pt-xl border-t border-slate-100">
                    <div className="flex items-center gap-4">
                       {featured.author?.photo?.sourceUrl && (
                          <img src={featured.author.photo.sourceUrl} className="w-12 h-12 rounded-full border border-slate-100 object-cover shadow-sm" alt="" />
                       )}
                       <Stack direction="column" className="gap-0">
                          <Text size="sm" weight="bold" className="text-slate-900">{featured.author?.name || "Editorial Team"}</Text>
                          <Text size="xs" className="text-slate-500 font-medium">{featured.author?.role || "Memory Care Specialist"}</Text>
                       </Stack>
                    </div>
                    <div className="flex items-center gap-4">
                       <div className="flex items-center gap-2 bg-white hover:bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 cursor-pointer transition-colors shadow-sm">
                          <Icon name="Link" size="sm" />
                          <Text size="sm" weight="bold">Copy link</Text>
                       </div>
                       <div className="flex gap-4 text-slate-500">
                          <Icon name="Twitter" size="sm" className="hover:text-slate-900 cursor-pointer transition-colors" />
                          <Icon name="Facebook" size="sm" className="hover:text-slate-900 cursor-pointer transition-colors" />
                          <Icon name="Linkedin" size="sm" className="hover:text-slate-900 cursor-pointer transition-colors" />
                       </div>
                    </div>
                 </div>
              </Stack>
           </Container>
        </section>
      )}

      {/* Grid Content */}
      <Container size="lg" padX="lg" className="mt-2xl">
         <div className="flex flex-col lg:flex-row gap-2xl">
            <aside className="w-full lg:w-72 shrink-0">
               <div className="sticky top-8 space-y-8">
                  <Stack direction="column" gap="md">
                     <Text size="sm" weight="bold" className="uppercase tracking-[0.2em] text-slate-500">Library Sections</Text>
                     <nav className="flex flex-col gap-2">
                        <Link href={`/${kindAlias}`} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${!activeTopicSlug ? 'bg-slate-100 text-primary shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>
                           <Icon name="LayoutGrid" size="sm" />
                           <Text size="sm">Full Collection</Text>
                        </Link>
                        {availableTopics.map(t => (
                          <Link key={t.slug} href={`/${kindAlias}?topic=${t.slug}`} className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTopicSlug === t.slug ? 'bg-slate-100 text-primary shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-50'}`}>
                             <Icon name="Bookmark" size="sm" />
                             <Text size="sm">{t.name}</Text>
                          </Link>
                        ))}
                     </nav>
                  </Stack>
               </div>
            </aside>

            <div className="flex-1 space-y-xl">
               <Grid columns="2" gap="xl">
                  {(activeTopicSlug ? posts : others).map((p) => (
                    <Link key={p.databaseId} href={`/${kindAlias}/${p.slug}`} className="group block">
                      <Stack direction="column" gap="md">
                        <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-slate-50 relative border shadow-sm group-hover:shadow-md transition-shadow">
                           {p.heroImage?.sourceUrl && <img src={p.heroImage.sourceUrl} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />}
                        </div>
                        <Stack direction="row" gap="xs" align="center">
                           <Text size="xs" weight="bold" color="primary">{p.readTimeMinutes} Min Read</Text>
                           <Text size="xs" color="muted">•</Text>
                           <Text size="xs" color="muted">{new Date(p.date).toLocaleDateString("en-US", { month: 'short', day: 'numeric' })}</Text>
                        </Stack>
                        <Heading level={3} size="md" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2 text-slate-900">
                           {p.title}
                        </Heading>
                      </Stack>
                    </Link>
                  ))}
               </Grid>
            </div>
         </div>
      </Container>
    </main>
  );
}

/** 
 * MEMORY CARE ARTICLE: "The Guided Narrative" 
 * Structural Match: Title ABOVE, Image CENTER, Byline UNDER.
 */
export function TrustedMemoryCareBlogPost({
  brand,
  post,
  related,
  kindAlias,
}: BlogPostProps) {
  const pageUrl = `https://${brand.domain}/${kindAlias}/${post.slug}`;
  const schema = buildBlogPostSchema({ brand, post, pageUrl, kindAlias });
  const { html: bodyWithIds, toc } = extractToc(post.body || "");

  return (
    <main>
      <article className="bg-white pb-2xl">
      <TrustedMemoryCareTheme />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* 1. Header Navigation Row */}
      <section className="bg-white pt-xl pb-lg border-b border-slate-100">
         <Container size="lg" padX="lg">
            <div className="flex justify-between items-center mb-xl">
               <Link href={`/${kindAlias}`} className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                  <Icon name="ArrowLeft" size="sm" />
                  <Text size="xs" weight="bold">Back to resources</Text>
               </Link>
               <div className="hidden md:flex bg-slate-50 p-1 rounded-xl border border-slate-200">
                  <input type="email" aria-label="Email address" placeholder="Enter your email" className="bg-transparent px-4 py-2 text-xs focus:outline-none min-w-[10rem]" />
                  <Button variant="solid" size="sm" radius="lg" className="bg-slate-900 text-white text-[10px] uppercase">Subscribe</Button>
               </div>
            </div>

            {/* 2. Article Identity Block (ABOVE Image) */}
            <Stack direction="column" gap="md" className="mb-2xl">
               <TopicChips topics={post.topics} size="sm" />
               <Heading level={1} size="display" weight="bold" className="text-slate-900 leading-tight tracking-tight max-w-[60rem]">
                  {post.title}
               </Heading>
               {post.dek && (
                  <Text size="lg" className="text-slate-500 font-medium leading-relaxed max-w-[50rem]">
                     {post.dek}
                  </Text>
               )}
            </Stack>

            {/* 3. Huge Hero Image (Centered centerpiece) */}
            {post.heroImage?.sourceUrl && (
               <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl relative border border-slate-100 bg-slate-50 mb-xl">
                  <img src={post.heroImage.sourceUrl} className="absolute inset-0 w-full h-full object-cover" alt="" />
               </div>
            )}

            {/* 4. Author Byline (UNDER Image) */}
            <div className="pt-lg">
               <Byline 
                 author={post.author} 
                 reviewer={post.reviewer} 
                 readTimeMinutes={post.readTimeMinutes}
                 lastUpdatedAt={post.lastUpdatedAt || post.modified} 
               />
            </div>
         </Container>
      </section>

      {/* Main Narrative Area */}
      <Container size="lg" padX="lg" className="py-2xl">
         <div className="grid lg:grid-cols-[1fr_20rem] gap-2xl">
            <div className="min-w-0">
               {toc.length > 0 && (
                  <Surface variant="muted" pad="lg" radius="xl" className="mb-2xl bg-slate-50 border border-slate-100">
                     <Stack direction="column" gap="md">
                        <div className="flex items-center gap-3 text-primary">
                           <Icon name="List" size="sm" />
                           <Text size="sm" weight="bold" className="uppercase tracking-widest">In this resource guide</Text>
                        </div>
                        <TableOfContents toc={toc} />
                     </Stack>
                  </Surface>
               )}

               <div className="prose-blog max-w-none mb-2xl" dangerouslySetInnerHTML={{ __html: bodyWithIds || "" }} />
               
               <FaqAccordion faqs={post.faqs} />
               
               <div className="pt-2xl border-t border-slate-100">
                  {post.author && <AuthorBioCard author={post.author} />}
               </div>
            </div>
            
            <aside className="hidden lg:block">
               <div className="sticky top-8 space-y-xl">
                  <Surface variant="default" pad="lg" radius="xl" className="border-slate-100 shadow-sm bg-white">
                     <Stack direction="column" gap="md">
                        <Text size="sm" weight="bold" className="uppercase tracking-widest text-slate-500">Share Guide</Text>
                        <ShareButtons title={post.title} url={pageUrl} />
                     </Stack>
                  </Surface>
               </div>
            </aside>
         </div>
      </Container>

      {/* Discovery Section */}
      {related.length > 0 && (
        <Surface variant="muted" pad="2xl" className="bg-slate-50 border-t border-slate-100">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl">
               <Stack direction="row" justify="between" align="center">
                  <Heading level={2} size="md" weight="bold" className="text-slate-900">Related Resources</Heading>
                  <Link href={`/${kindAlias}`} className="text-primary font-bold text-sm hover:underline">View All Library Guides</Link>
               </Stack>
               <Grid columns="3" gap="lg">
                 {related.map(p => (
                   <Link key={p.databaseId} href={`/${canonicalAliasForKind(brand, p.kindSlug) ?? kindAlias}/${p.slug}`} className="group block">
                     <Stack direction="column" gap="md">
                       <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-sm border border-white bg-white group-hover:shadow-md transition-shadow">
                         {p.heroImage?.sourceUrl && <img src={p.heroImage.sourceUrl} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-105" />}
                       </div>
                       <Heading level={3} size="sm" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2 text-slate-900 leading-snug">{p.title}</Heading>
                       <Text size="xs" color="muted" className="uppercase tracking-widest font-medium">Updated · {new Date(p.date).toLocaleDateString("en-US", { month: 'short', year: 'numeric' })}</Text>
                     </Stack>
                   </Link>
                 ))}
               </Grid>
            </Stack>
          </Container>
        </Surface>
      )}
      </article>
    </main>
  );
}
