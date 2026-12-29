import Link from "next/link";
import NextImage from "next/image";
import {
  Container,
  Icon,
  Surface,
  Stack,
  Heading,
  Text,
  Grid,
} from "@/components/primitives";
import { ElderCareAccessiblePalette } from "./palette";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import {
  getServicesForBrand,
  getTestimonialsForBrand,
  getFaqsForBrand,
} from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getLocationsForBrand } from "@/lib/wp/location-loader";
import { Metadata } from "next";

/** Full-bleed hero, so the browser should pick the smallest retina variant. */
const HERO_SIZES = "100vw";

export const metadata: Metadata = {
  title: "Elder Care Services | Professional In-Home Support & Resources",
  description: "Comprehensive elder care services and resources to help seniors age safely at home. We provide medically-informed support for families and caregivers.",
};

export async function ElderCareServicesHome({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  const [services, testimonials, faqs, posts, locations] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getLocationsForBrand(brand.databaseId),
  ]);

  const cityLabel =
    location?.addressLocality || location?.city.split(",")[0] || null;
  const headline = cityLabel
    ? `${brand.displayName} in ${cityLabel} for the people who give it everything`
    : `${brand.displayName} for the people who give it everything`;
  const sub = cityLabel
    ? `Family caregivers in ${cityLabel} carry more than most people see. We're here with local providers, real resources, and the kind of help that gives you a real break.`
    : "Family caregivers carry more than most people see. We're here to help you find the rest, the support, and the resources to keep going — and to take care of yourself, too.";

  // Sort and filter posts to get a good mix
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);

  const featuredPost = allFeatured.length > 0 ? allFeatured[0] : null;
  const recentPosts = allFeatured.length > 1 ? allFeatured.slice(1, 7) : [];

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? (kindSlug === "story" ? "caregivers" : "handbooks");

  return (
    <main className="bg-white overflow-x-hidden">
      <ElderCareAccessiblePalette />
      {/* ================= HERO SECTION (MATCHING REFERENCE) ================= */}
      <section className="relative min-h-[80vh] flex items-center justify-center py-12 md:py-16 lg:py-24 overflow-hidden bg-gray-900">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          {featuredPost?.heroImage?.sourceUrl ? (
            <>
              {/* LCP element: preloaded, high priority, never lazy. The darkening
                  is a plain overlay instead of a CSS filter, which the software
                  rasterizer has to re-blur on every paint of a full-viewport
                  layer. */}
              <NextImage
                src={featuredPost.heroImage.sourceUrl}
                alt="Elder Care Hero"
                fill
                priority
                fetchPriority="high"
                sizes={HERO_SIZES}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </>
          ) : (
            <div className="w-full h-full bg-gray-900" />
          )}
        </div>

        <Container size="lg" padX="lg" className="relative z-10 text-center">
          <div className="max-w-[1000px] mx-auto flex flex-col items-center">
            {/* Top Badge - Enhanced Contrast */}
            <div className="inline-flex items-center gap-3 px-4 py-1.5 sm:px-6 sm:py-2.5 rounded-full bg-white border border-primary/20 shadow-lg mb-6 sm:mb-10 relative z-20">
              <Icon name="Heart" size="sm" className="text-primary" />
              <span className="text-primary text-[10px] font-bold uppercase tracking-[0.25em]">
                Elder Care Support
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6 text-balance break-words">
              {headline.split(" for the people")[0]}
            </h1>

            {/* Subheadline - Fixed width and wrapping */}
            <p className="text-white/90 text-base md:text-xl lg:text-2xl max-w-[800px] mx-auto leading-relaxed mb-8">
              {sub}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <Link
                href="#journal"
                className="bg-white/10 text-white border border-white/20 font-bold uppercase tracking-[0.2em] px-8 py-4 rounded-full text-[10px] hover:bg-white/20 transition-all cursor-pointer flex items-center gap-2"
              >
                See our resources
              </Link>
            </div>

            {/* Trust Badge */}
            <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase tracking-widest">
              <Icon name="ShieldCheck" size="sm" className="text-white/60" />
              <span>Trusted by over 5,000 families and professional caregivers.</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= FEATURE 1: FAMILIARITY (ROBUST LAYOUT FIX) ================= */}
      <section className="py-12 md:py-16 lg:py-24 bg-white w-full">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 w-full">
            {/* Left Content Area */}
            <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
              {/* Section Tag Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 shadow-sm mb-10">
                <Icon name="Heart" size="sm" className="text-primary" />
                <span className="text-primary text-[10px] font-bold uppercase tracking-[0.15em]">
                  Elder Care Support
                </span>
              </div>

              <h2 className="font-display font-bold text-3xl md:text-5xl text-gray-900 leading-tight mb-6 w-full break-words">
                Familiarity brings comfort.
              </h2>

              <p className="text-gray-500 text-lg md:text-xl leading-relaxed mb-10 w-full">
                We've redesigned caregiver support to fit seamlessly into daily life. No new gadgets to learn—just the comfort of the TV you already love.
              </p>

              <ul className="w-full space-y-6">
                {[
                  "Easy to navigate with the standard TV remote.",
                  "Personalized daily reminders and task tracking.",
                  "Direct family connection with one-click calls."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 w-full">
                    <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon name="Check" size="sm" className="text-primary" />
                    </div>
                    <span className="text-gray-700 font-medium text-base md:text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Content Area (Image) */}
            <div className="w-full lg:w-1/2 mt-12 lg:mt-0">
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-50">
                {allFeatured[1]?.heroImage?.sourceUrl ? (
                  <NextImage
                    src={allFeatured[1].heroImage.sourceUrl}
                    alt={allFeatured[1].title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Locations Section */}
      {!location && locations.length > 0 && (
        <Surface id="locations" pad="none" variant="default" className="bg-surface-muted py-12 md:py-16 lg:py-24">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl" align="center">
              <div className="text-center space-y-4 mb-8">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Icon name="MapPin" size="lg" className="text-primary" />
                </div>
                <Heading level={2} size="lg" weight="bold" className="md:text-4xl text-2xl break-words">
                  Find {brand.displayName} Near You
                </Heading>
                <Text size="md" color="muted">
                  Professional respite care services at {locations.length} locations across the country
                </Text>
              </div>

              <Surface
                variant="default"
                radius="lg"
                border
                className="w-full max-w-7xl p-2 bg-white shadow-xl"
              >
                <div className="p-4 md:p-8">
                  <Grid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-4" gap="lg">
                    {locations.map((l) => {
                      const cityName = l.addressLocality || l.city.split(",")[0];
                      const stateName = l.state || l.addressRegion || "";
                      const isLocal = process.env.NODE_ENV === "development";
                      const destDomain = isLocal ? `${brand.domain.split('.')[0]}.localhost:3000` : brand.domain;
                      const locHref = isLocal ? `http://${l.slug}.${destDomain}/` : `https://${l.slug}.${destDomain}/`;

                      return (
                        <Surface
                          key={l.databaseId}
                          variant="default"
                          radius="md"
                          border
                          className="hover:border-primary/50 hover:shadow-lg transition-all duration-300 group"
                        >
                          <Stack direction="column" gap="md" className="p-6 h-full">
                            <Stack direction="row" justify="between" align="start">
                              <Stack direction="column" gap="none">
                                <Heading level={3} size="sm" weight="bold">
                                  {cityName}
                                </Heading>
                                <Text size="xs" weight="bold" className="text-primary uppercase tracking-wider">
                                  {stateName}
                                </Text>
                              </Stack>
                              <Icon name="MapPin" size="sm" color="muted" className="opacity-50 group-hover:text-primary group-hover:opacity-100 transition-all" />
                            </Stack>

                            <div className="space-y-1">
                              <Text size="sm" color="muted" className="leading-snug">
                                {l.streetAddress}
                              </Text>
                              <Text size="sm" color="muted">
                                {cityName}, {stateName} {l.postalCode}
                              </Text>
                            </div>

                            {l.phone && (
                              <a
                                href={`tel:${l.phone.replace(/[^+0-9]/g, "")}`}
                                className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity font-medium mt-2"
                              >
                                <Icon name="Phone" size="sm" className="shrink-0" />
                                <Text size="md" weight="bold" className="text-primary truncate">{l.phone}</Text>
                              </a>
                            )}

                            <div className="mt-auto pt-4 border-t border-border/50">
                              <Link
                                href={locHref}
                                className="flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
                              >
                                View Resources for {cityName} <span className="text-lg">→</span>
                              </Link>
                            </div>
                          </Stack>
                        </Surface>
                      );
                    })}
                  </Grid>
                </div>
              </Surface>
            </Stack>
          </Container>
        </Surface>
      )}




      {/* ================= RESOURCE GRID: EXPLORE ELDER CARE RESOURCES ================= */}
      <section id="resources" className="py-12 md:py-24 lg:py-32 bg-[#fdfaf5]">
        <Container size="lg" padX="lg">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-gray-900 break-words">
              Explore Elder Care Resources
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "What Is Elder Care?",
                desc: "Understand the full spectrum of elder care options, from in-home help to facility-based care and everything in between.",
                href: "/what-is-elder-care"
              },
              {
                title: "How Much Does It Cost?",
                desc: "Get transparent pricing for in-home care, assisted living, nursing homes, and other elder care options in your area.",
                href: "/elder-care-cost"
              },
              {
                title: "Paying for Care",
                desc: "Navigate Medicare, Medicaid, VA benefits, long-term care insurance, and other financial resources for elder care.",
                href: "/paying-for-elder-care"
              },
              {
                title: "Senior Living Options",
                desc: "Compare independent living, assisted living, memory care, and nursing homes to find the right fit.",
                href: "/senior-living-options"
              },
              {
                title: "Aging in Place",
                desc: "Learn how to help your loved one stay safely at home with modifications, technology, and support services.",
                href: "/aging-in-place"
              },
              {
                title: "Signs a Parent Needs Help",
                desc: "Recognize the warning signs that indicate your aging parent may need additional care and support.",
                href: "/signs-elderly-parent-needs-help",
                highlight: true
              }
            ].map((resource, i) => (
              <Surface
                key={i}
                variant="default"
                radius="2xl"
                border
                className="p-6 md:p-10 bg-white border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 md:gap-6"
              >
                <h3 className={`font-display font-bold text-2xl ${resource.highlight ? "text-primary" : "text-gray-900"} transition-colors`}>
                  {resource.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {resource.desc}
                </p>
              </Surface>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= JOURNAL SECTION (3 COLUMNS) ================= */}
      <section id="journal" className="py-12 md:py-16 lg:py-24 bg-surface-muted border-t border-border/50 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-1/3 h-[120%] bg-white/20 -skew-x-12 translate-x-1/2 rounded-l-[100px] pointer-events-none" />

        <Container size="lg" padX="lg" className="relative z-10">
          <div className="flex flex-col gap-12 lg:gap-16">
            <div className="flex flex-col md:flex-row items-baseline justify-between gap-6">
              <div className="flex flex-col items-start gap-4 z-10 relative">
                {/* Visual anchor */}
                <div className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-primary rounded-full hidden md:block" />
                <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
                  The Journal
                </Text>
                <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight">
                  Insights & Stories
                </h2>
              </div>
              <Link href="/handbooks" className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[#C2410C] hover:text-[#9A3412] transition-colors">
                View all resources
                <div className="w-8 h-8 rounded-full bg-[#ffedd5] flex items-center justify-center group-hover:bg-[#ffc299] transition-colors">
                  <Icon name="ArrowRight" size="sm" className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              {featuredPost && (
                <div className="lg:col-span-8 group relative z-10">
                  <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`} className="block focus:outline-none">
                    <Surface variant="default" radius="2xl" border className="overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                      <div className="aspect-[16/10] relative bg-surface-muted overflow-hidden">
                        {featuredPost.heroImage?.sourceUrl ? (
                          <NextImage
                            src={featuredPost.heroImage.sourceUrl}
                            alt={featuredPost.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 800px"
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Icon name="Image" size="md" color="muted" />
                          </div>
                        )}
                        <div className="absolute top-6 left-6 px-4 py-2 bg-white rounded-full shadow-lg">
                          <Text size="xs" weight="bold" className="uppercase tracking-widest text-primary">
                            {featuredPost.kindSlug === "guide" ? "Handbooks" : "Stories"}
                          </Text>
                        </div>
                      </div>
                      <Stack direction="column" gap="md" className="p-6 lg:p-8 relative">
                        <h3 className="font-display font-bold text-3xl md:text-4xl text-gray-900 group-hover:text-primary transition-colors leading-[1.15]">
                          {featuredPost.title}
                        </h3>
                        {featuredPost.dek && (
                          <Text size="lg" color="muted" className="line-clamp-3 leading-relaxed max-w-2xl">
                            {featuredPost.dek}
                          </Text>
                        )}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 text-sm font-bold text-gray-600 font-sans tracking-wide">
                            <span>{featuredPost.author?.name || "Editorial Team"}</span>
                            <span>•</span>
                            <span>{featuredPost.readTimeMinutes ? `${featuredPost.readTimeMinutes} min read` : "5 min read"}</span>
                          </div>
                          <div className="w-14 h-14 bg-primary text-white rounded-2xl shadow-xl flex items-center justify-center rotate-3 group-hover:-rotate-3 group-hover:scale-110 transition-all duration-500">
                            <Icon name="ArrowRight" size="md" />
                          </div>
                        </div>
                      </Stack>
                    </Surface>
                  </Link>
                </div>
              )}

              {recentPosts.length > 0 && (
                <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8 justify-between relative z-10">
                  {recentPosts.slice(0, 3).map((post) => (
                    <Link key={post.databaseId} href={`/${getAlias(post.kindSlug)}/${post.slug}`} className="group focus:outline-none flex-1">
                      <Surface variant="default" radius="2xl" border className="bg-white p-6 md:p-8 h-full hover:border-primary/30 hover:shadow-xl transition-all duration-300">
                        <Stack direction="column" justify="between" className="h-full gap-6">
                          <Stack direction="column" gap="sm">
                            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.2em]">
                              {post.kindSlug === "guide" ? "Handbooks" : "Stories"}
                            </Text>
                            <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 group-hover:text-primary transition-colors leading-tight line-clamp-3">
                              {post.title}
                            </h3>
                          </Stack>
                          <div className="flex items-center justify-between border-t border-border/50 pt-4 mt-auto">
                            <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">
                              {post.readTimeMinutes ? `${post.readTimeMinutes} min read` : "Read more"}
                            </Text>
                            <div className="w-8 h-8 rounded-full border border-border/50 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-colors text-gray-400">
                              <Icon name="ArrowRight" size="sm" className="scale-75" />
                            </div>
                          </div>
                        </Stack>
                      </Surface>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= COMMON QUESTIONS GRID (2 COLUMNS) ================= */}
      <section className="py-12 md:py-16 lg:py-24 bg-white border-b border-gray-100">
        <Container size="lg" padX="lg" className="text-center">
          <div className="max-w-3xl mx-auto mb-20">
            <h2 className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-gray-900 leading-tight break-words">
              Common Questions About Elder Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16 text-left max-w-6xl mx-auto">
            {[
              {
                q: "How do I know when my parent needs elder care?",
                a: "Changes in hygiene, missed medications, unexplained weight loss, and increased isolation are common signs that an aging parent may need additional support. Recognizing these early allows families to explore options before a crisis occurs.",
                link: "Read the full guide",
                href: "/signs-elderly-parent-needs-help",
                icon: "CircleHelp"
              },
              {
                q: "How do I choose the right care option?",
                a: "Selecting the right elder care involves assessing your loved one's needs, understanding available options, checking credentials, and visiting potential providers.",
                link: "See our evaluation checklist",
                href: "/finding-elder-care",
                icon: "ClipboardCheck"
              },
              {
                q: "How much does elder care cost?",
                a: "Get transparent pricing for in-home care, assisted living, nursing homes, and other elder care options in your area. Costs vary by region and care intensity.",
                link: "See cost guide",
                href: "/elder-care-cost",
                icon: "CircleDollarSign"
              },
              {
                q: "Have more questions?",
                a: "Browse our comprehensive FAQ covering everything from types of care to costs, insurance, and planning for the future.",
                link: "Visit our FAQ",
                href: "/elder-care-faqs",
                icon: "MessagesSquare"
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Icon name={item.icon as any} size="md" className="text-primary" />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display font-bold text-xl text-gray-900 leading-tight group-hover:text-primary transition-colors">
                    {item.q}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      {/* FAQ Details Section */}
      {faqs.length > 0 && (
        <Surface variant="default" pad="2xl" className="bg-gray-50/50">
          <Container size="lg" padX="lg">
            <div className="grid grid-cols-12 gap-8 md:gap-16 items-start">
              <div className="col-span-12 md:col-span-4 lg:col-span-4 xl:col-span-3 pb-8 md:pb-0 md:sticky md:top-32">
                <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em] mb-4 block">
                  Support
                </Text>
                <Heading level={2} size="xl" weight="bold" className="text-gray-900 leading-tight">
                  Common Questions
                </Heading>
                <p className="text-gray-500 mt-6 leading-relaxed">
                  Navigating elder care can be overwhelming. We're here to answer your top questions.
                </p>
              </div>

              <div className="col-span-12 md:col-[start-6] md:col-span-7 xl:col-[start-5] xl:col-span-8">
                <Stack direction="column" gap="md">
                  {faqs.map((faq) => (
                    <Surface
                      key={faq.databaseId}
                      variant="muted"
                      radius="md"
                      border
                      className="overflow-hidden bg-white transition-all duration-300 group hover:shadow-lg hover:border-primary/20"
                    >
                      <div className="p-8">
                        {/* <details> keeps the accordion readable for touch and
                            keyboard users — the previous hover-only reveal hid
                            every answer on mobile. */}
                        <details className="group/faq">
                          <summary className="cursor-pointer list-none flex items-center justify-between gap-md">
                            <Text size="md" weight="bold" className="text-gray-900 group-hover/faq:text-primary transition-colors">
                              {faq.question}
                            </Text>
                            <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center flex-shrink-0 group-hover/faq:bg-primary group-hover/faq:text-white group-open/faq:bg-primary group-open/faq:text-white transition-all duration-500">
                              <span className="text-xl leading-none group-open/faq:rotate-45 transition-transform">+</span>
                            </div>
                          </summary>
                          <div className="pt-4">
                            <Text size="md" color="muted" className="leading-relaxed pt-2 border-t border-gray-50">
                              {faq.answer}
                            </Text>
                          </div>
                        </details>
                      </div>
                    </Surface>
                  ))}
                </Stack>
              </div>
            </div>
          </Container>
        </Surface>
      )}

      {/* ================= BOTTOM CTA BANNER ================= */}
      <section className="py-12 lg:py-16 bg-white relative">
        <Container size="lg" padX="lg">
          <div className="bg-[#DCCCAC] rounded-[30px] px-6 py-12 lg:py-20 text-center relative overflow-hidden shadow-xl border border-[#B8A88B]/20">
            {/* Decorative background elements matching the professional 'magazine' style */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

            <Stack direction="column" gap="lg" align="center" className="relative z-10 w-full">
              <h2 className="font-display font-medium text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-[1.1] w-full">
                Bring peace of mind <br className="hidden md:block" /> to your loved ones.
              </h2>

              <p className="text-gray-800/80 text-base md:text-xl leading-relaxed font-medium w-full">
                Connect with our team to learn how we can help you provide better, more connected care.
              </p>

              <div className="flex justify-center pt-4">
                <Link
                  href="#locations"
                  className="px-12 py-5 bg-primary text-white rounded-full font-bold uppercase tracking-widest text-[11px] hover:brightness-95 transition-all shadow-xl shadow-primary/20"
                >
                  Explore More
                </Link>
              </div>
            </Stack>
          </div>
        </Container>
      </section>
    </main>
  );
}