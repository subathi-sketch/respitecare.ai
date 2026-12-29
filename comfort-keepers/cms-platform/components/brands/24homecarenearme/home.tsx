import Link from "next/link";
import NextImage from "next/image";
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
import type { BrandTemplateProps } from "@/lib/brands/registry";
import {
  getServicesForBrand,
  getTestimonialsForBrand,
  getFaqsForBrand,
} from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getLocationsForBrand } from "@/lib/wp/location-loader";
import { resolveServiceIcon } from "@/lib/brands/icons";

/**
 * `text-primary` (#C2410C) only makes 4.48:1 on the 10% primary tint used by the
 * featured pill — one hair under WCAG AA. Same hue, one step darker, gives
 * 5.3:1 on that tint and 6.1:1 on white, so it stays legible if the pill is ever
 * placed on a coloured surface.
 */
const PRIMARY_ON_TINT = "text-[#B03A0B]";

export async function TwentyFourHomeCareHome({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  const [services, testimonials, faqs, posts, locations] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getLocationsForBrand(brand.databaseId),
  ]);

  const brandName = brand.displayName.replace(/\.com$/i, "");
  const cityLabel =
    location?.addressLocality || location?.city.split(",")[0] || null;
  const headline = cityLabel
    ? `${brandName} in ${cityLabel} for the people who give it everything`
    : `${brandName} for the people who give it everything`;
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
    <main className="bg-[#FCFCFD] selection:bg-primary/10">
      {/* ================= HERO SECTION (MODERN OVERLAP) ================= */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F5F7FA] -z-10 rounded-bl-[10rem] hidden lg:block"></div>
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10"></div>

        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start lg:items-center">
            {/* Left Content */}
            <div className="w-full lg:w-3/5 z-10">
              <Stack direction="column" gap="lg" className="max-w-[42rem]">
                <div className="space-y-4 md:space-y-6">
                  <div className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white rounded-lg shadow-sm border border-gray-100">
                    <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-primary animate-pulse"></span>
                    <Text size="xs" weight="bold" className="uppercase tracking-[0.2em] text-gray-500 text-[9px] md:text-xs">
                      Premier Care Solutions
                    </Text>
                  </div>

                  <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-7xl leading-[0.95] text-gray-900 tracking-tight">
                    {headline.split(" for the people")[0]}
                  </h1>

                  <p className="text-xl text-gray-500 leading-relaxed max-w-[42rem] mt-2 md:mt-4">
                    {sub}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="#services"
                    className="px-6 py-4 md:px-10 md:py-6 bg-white text-gray-900 border border-gray-200 rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-gray-50 transition-all shadow-sm flex items-center justify-center"
                  >
                    Explore Services
                  </Link>
                </div>

                {/* Trust Metrics */}
                <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
                  <div className="flex-1">
                    <Text size="lg" weight="bold" className="text-gray-900">5k+</Text>
                    <Text size="xs" weight="bold" className="uppercase tracking-widest text-gray-400 whitespace-nowrap">Families Served</Text>
                  </div>
                  <div className="w-px h-10 bg-gray-100"></div>
                  <div className="flex-1">
                    <Text size="lg" weight="bold" className="text-gray-900">24/7</Text>
                    <Text size="xs" weight="bold" className="uppercase tracking-widest text-gray-400 whitespace-nowrap">Dedicated Support</Text>
                  </div>
                </div>
              </Stack>
            </div>

            {/* Right Visuals - Overlapping Images */}
            <div className="w-full lg:w-2/5 relative mt-12 lg:mt-0 lg:translate-x-12">
              <div className="relative aspect-[4/5] w-full max-w-[28rem] mx-auto lg:ml-auto">
                {/* Main Image */}
                <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] z-20 border-[12px] border-white">
                  {featuredPost?.heroImage?.sourceUrl ? (
                    <NextImage
                      src={featuredPost.heroImage.sourceUrl}
                      alt=""
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1024px) 90vw, 448px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <Icon name="Image" size="lg" className="text-gray-200" />
                    </div>
                  )}
                </div>

                {/* Overlapping Floating Element */}
                <div className="absolute -bottom-10 -left-10 lg:-left-20 bg-white p-8 rounded-[2rem] shadow-2xl z-30 hidden sm:block max-w-[280px] border border-gray-50">
                  <Stack direction="column" gap="md">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center overflow-hidden">
                          <Icon name="User" size="sm" className="text-primary" />
                        </div>
                      ))}
                    </div>
                    <Text size="sm" weight="bold" className="text-gray-900 leading-snug">
                      Join our community of professional caregivers
                    </Text>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="Star" size="sm" className="text-primary fill-primary" />)}
                    </div>
                  </Stack>
                </div>

                {/* Decorative Background Shape */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full -z-10 blur-3xl"></div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SERVICES SECTION (MINIMALIST GRID) ================= */}
      <section id="services" className="py-12 md:py-16 lg:py-24 bg-white">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-20 gap-6 md:gap-8">
            <div className="max-w-[42rem] space-y-3 md:space-y-4">
              <Text size="xs" weight="bold" className="uppercase tracking-[0.2em] md:tracking-[0.3em] text-primary text-[10px] md:text-xs">Our Expertise</Text>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-[1.05]">
                Ways we bring <br className="hidden md:block" /> comfort home.
              </h2>
            </div>
            <p className="text-gray-500 text-base md:text-lg max-w-[28rem] text-left leading-relaxed">
              Every family is different. Our services are tailored to provide exactly what you need, when you need it.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((s, idx) => {
              const displayIcon = resolveServiceIcon(s.title, s.icon);

              return (
                <div
                  key={s.databaseId}
                  className="group relative bg-white p-6 md:p-10 lg:p-14 rounded-3xl md:rounded-[3.5rem] border border-gray-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
                >
                  {/* Background Numbering */}
                  <span className="absolute -top-6 -right-6 text-[10rem] font-black text-gray-50 leading-none select-none group-hover:text-primary/5 transition-colors duration-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center gap-6 mb-10">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <Icon name={displayIcon} size="lg" color="primary" className="group-hover:text-white" />
                      </div>
                      <h3 className="font-display font-black text-3xl text-gray-900 tracking-tight">{s.title}</h3>
                    </div>

                    <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-[28rem]">
                      {s.summary}
                    </p>

                    {/* Features List */}
                    {s.features && s.features.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                        {s.features.slice(0, 4).map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-3">
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                              <Icon name="Check" size="sm" className="text-primary" />
                            </div>
                            <Text size="xs" weight="medium" className="text-gray-600">{feature}</Text>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-8 border-t border-gray-50">
                      <Link
                        href="/about"
                        className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-gray-900 group-hover:text-primary transition-colors"
                      >
                        Detailed Service Breakdown <Icon name="ArrowRight" size="sm" className="group-hover:translate-x-2 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ================= JOURNAL SECTION (MAGAZINE STYLE) ================= */}
      {featuredPost && (
        <section id="journal" className="py-12 md:py-16 lg:py-24 bg-[#FCFCFD]">
          <Container size="lg" padX="lg">
            <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`} className="block group">
              <Surface variant="default" radius="2xl" border className="overflow-hidden hover:shadow-2xl transition-all duration-500 bg-white border-gray-100">
                <Grid columns="2" className="min-h-[28rem] overflow-hidden">
                  <div className="relative h-full min-h-[20rem]">
                    {featuredPost.heroImage?.sourceUrl ? (
                      <NextImage
                        src={featuredPost.heroImage.sourceUrl}
                        alt={featuredPost.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 w-full h-full bg-gray-50 flex items-center justify-center">
                        <Icon name="Image" size="lg" className="text-gray-200" />
                      </div>
                    )}
                  </div>
                  <Stack direction="column" gap="none" className="p-6 md:p-10 lg:p-16 justify-center gap-6 lg:gap-10">
                    <Stack direction="column" gap="md" className="gap-3 md:gap-4">
                      <div className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:px-3 md:py-1.5 bg-primary/10 rounded-full w-fit border border-primary/5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
                        <span className={`font-bold leading-none uppercase tracking-[0.2em] md:tracking-widest text-[9px] md:text-[10px] ${PRIMARY_ON_TINT}`}>
                          Featured {featuredPost.kindSlug === "guide" ? "Guide" : "Story"}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-gray-900 group-hover:text-primary transition-colors leading-[1.1] tracking-tight">
                        {featuredPost.title}
                      </h3>
                      {featuredPost.dek && (
                        <p className="text-sm md:text-base text-gray-500 leading-relaxed line-clamp-3">
                          {featuredPost.dek}
                        </p>
                      )}
                    </Stack>
                    <div className="flex items-center gap-2 md:gap-3 text-gray-900 font-bold group-hover:gap-4 transition-all duration-300">
                      <span className="uppercase tracking-[0.2em] font-sans text-[10px] md:text-[11px]">Read Article</span>
                      <Icon name="ArrowRight" size="sm" className="scale-75 md:scale-100" />
                    </div>
                  </Stack>
                </Grid>
              </Surface>
            </Link>
          </Container>
        </section>
      )}

      {/* Latest Journal Entries */}
      <section className="py-12 md:py-16 lg:py-24 bg-white border-t border-gray-50">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-gray-100 pb-10">
              <div className="max-w-[42rem] space-y-4">
                <Text size="xs" weight="bold" className="uppercase tracking-[0.3em] text-primary">The Library</Text>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gray-900 tracking-tight">
                  Latest Insights from <br className="hidden md:block" /> our Journal.
                </h2>
              </div>
              <Link
                href="/caregivers"
                className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors"
              >
                View All Resources <Icon name="ArrowRight" size="sm" />
              </Link>
            </div>

            {recentPosts.length > 0 ? (
              <Grid columns="2" gap="xl" className="mt-4">
                {recentPosts.map((p) => (
                  <Link
                    key={p.databaseId}
                    href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                    className="group block h-full"
                  >
                    <Surface variant="default" radius="2xl" border className="h-full overflow-hidden hover:shadow-xl transition-all duration-500 bg-white border-gray-50">
                      <Stack direction="column" gap="none" className="h-full">
                        {p.heroImage?.sourceUrl ? (
                          <div className="aspect-[16/9] relative w-full overflow-hidden">
                            <NextImage
                              src={p.heroImage.sourceUrl}
                              alt={p.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="aspect-[16/9] bg-gray-50 flex items-center justify-center">
                            <Icon name="Image" size="md" className="text-gray-200" />
                          </div>
                        )}
                        <Stack direction="column" gap="md" className="p-8 flex-1">
                          <Stack direction="row" gap="xs" align="center">
                            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">
                              {p.kindSlug === "guide" ? "Guide" : "Story"}
                            </Text>
                            {p.readTimeMinutes && (
                              <>
                                <Text size="xs" className="text-gray-300">·</Text>
                                <Text size="xs" className="text-gray-500 font-medium">{p.readTimeMinutes} min read</Text>
                              </>
                            )}
                          </Stack>
                          <Heading level={3} size="sm" weight="bold" className="text-gray-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {p.title}
                          </Heading>
                          {p.dek && (
                            <Text size="sm" className="text-gray-500 line-clamp-2 leading-relaxed">
                              {p.dek}
                            </Text>
                          )}
                          <div className="mt-auto pt-6 flex items-center gap-2 text-gray-900 font-bold group-hover:gap-4 transition-all text-[10px] uppercase tracking-widest">
                            Continue Reading <Icon name="ArrowRight" size="sm" />
                          </div>
                        </Stack>
                      </Stack>
                    </Surface>
                  </Link>
                ))}
              </Grid>
            ) : (
              <Surface pad="2xl" variant="muted" radius="2xl" border className="text-center">
                <Stack direction="column" gap="md" align="center">
                  <Icon name="BookOpen" size="lg" className="text-gray-300" />
                  <Heading level={3} size="md" weight="medium" className="text-gray-900">
                    More resources coming soon
                  </Heading>
                  <Text size="sm" className="text-gray-500">
                    We are currently preparing new insights and guides for your family.
                  </Text>
                </Stack>
              </Surface>
            )}
          </Stack>
        </Container>
      </section>

      {/* ================= TESTIMONIALS SECTION (ELEGANT) ================= */}
      {testimonials.length > 0 && (
        <section className="py-12 md:py-16 lg:py-24 bg-white">
          <Container size="lg" padX="lg">
            <div className="relative p-8 md:p-12 lg:p-24 rounded-3xl md:rounded-[4rem] bg-[#F8FAFC] overflow-hidden border border-gray-100">
              <Icon name="Quote" size="lg" className="absolute top-12 left-12 text-primary/10 w-40 h-40" />

              <div className="relative z-10 max-w-[56rem] mx-auto text-center">
                <Text size="xs" weight="bold" className="uppercase tracking-[0.4em] text-gray-400 mb-12 block">Voice of the families</Text>

                {/* We'll just show the first one as a primary highlight for this layout */}
                <div className="space-y-12">
                  <h3 className="font-display font-medium text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight italic">
                    "{testimonials[0].quote}"
                  </h3>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 mb-6 flex items-center justify-center">
                      <Icon name="User" size="md" className="text-primary" />
                    </div>
                    <Text size="lg" weight="bold" className="text-gray-900">{testimonials[0].authorName}</Text>
                    <Text size="xs" weight="bold" className="uppercase tracking-widest text-gray-400 mt-2">
                      {testimonials[0].authorRole || "Family Caregiver"} {testimonials[0].city ? `· ${testimonials[0].city}` : ""}
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ================= LOCATIONS SECTION (CLEAN LIST) ================= */}
      {!location && locations.length > 0 && (
        <section id="locations" className="py-12 md:py-16 lg:py-24 bg-white border-t border-gray-50">
          <Container size="lg" padX="lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-start">
              <div className="relative lg:sticky lg:top-32 space-y-4 md:space-y-8">
                <Text size="xs" weight="bold" className="uppercase tracking-[0.2em] md:tracking-[0.4em] text-primary text-[10px] md:text-xs">National Presence</Text>
                <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-[0.95]">
                  Find care <br className="hidden sm:block" /> near you.
                </h2>
                <p className="text-gray-500 text-base md:text-xl lg:text-2xl leading-relaxed max-w-[28rem]">
                  We operate in key locations across the country, providing local expertise backed by national standards.
                </p>
                <div className="pt-4 md:pt-8">
                  <div className="inline-flex items-center gap-3 md:gap-4 px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-100">
                    <Icon name="MapPin" size="md" className="text-primary hidden sm:block" />
                    <Icon name="MapPin" size="sm" className="text-primary sm:hidden" />
                    <Text size="sm" weight="bold" className="text-gray-900 uppercase tracking-widest text-[10px] md:text-sm">
                      {locations.length} Locations Nationwide
                    </Text>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {locations.map((l) => {
                  const cityName = l.addressLocality || l.city.split(",")[0];
                  const isLocal = process.env.NODE_ENV === "development";
                  const destDomain = isLocal ? `${brand.domain.split('.')[0]}.localhost:3000` : brand.domain;
                  const locHref = isLocal ? `http://${l.slug}.${destDomain}/` : `https://${l.slug}.${destDomain}/`;

                  return (
                    <Link
                      key={l.databaseId}
                      href={locHref}
                      className="group block p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all"
                    >
                      <div className="flex justify-between items-center gap-6">
                        <div className="space-y-2 flex-1">
                          <Text size="xs" weight="bold" className="uppercase tracking-widest text-primary">
                            {l.state || l.addressRegion}
                          </Text>
                          <h3 className="text-2xl font-display font-bold text-gray-900">{cityName}</h3>
                          <Text size="sm" color="muted">{l.streetAddress}</Text>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                          <Icon name="ArrowRight" size="sm" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ================= FAQ SECTION (SPLIT LAYOUT) ================= */}
      {faqs.length > 0 && (
        <section className="py-12 md:py-16 lg:py-24 bg-[#F8FAFC]">
          <Container size="lg" padX="lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 lg:gap-24">
              <div className="lg:col-span-4 space-y-4 md:space-y-8 pr-0 md:pr-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#D44015] flex items-center justify-center text-white shadow-xl shadow-[#D44015]/20">
                  <Icon name="CircleHelp" size="md" color="inverse" className="sm:hidden" />
                  <Icon name="CircleHelp" size="lg" color="inverse" className="hidden sm:block" />
                </div>
                <h2 className="font-display font-black text-4xl lg:text-5xl text-[#0F172A] tracking-tight leading-[0.95]">
                  Common Questions.
                </h2>
                <p className="text-gray-500 text-base md:text-lg leading-relaxed">
                  Everything you need to know about starting care for your loved ones. Can't find what you're looking for? Reach out anytime.
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6 space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.databaseId} className="bg-white rounded-2xl md:rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                    <details className="group">
                      <summary className="cursor-pointer list-none flex items-center justify-between p-6 md:p-10 gap-4 md:gap-6">
                        <span className="font-display font-bold text-base md:text-xl text-gray-900 pr-2 md:pr-4 leading-tight flex-1">
                          {faq.question}
                        </span>
                        <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0 group-open:bg-gray-900 group-open:text-white transition-all">
                          <Icon name="Plus" size="sm" className="group-open:rotate-45 transition-transform" />
                        </div>
                      </summary>
                      <div className="px-6 md:px-10 pb-6 md:pb-10 -mt-2 md:-mt-4">
                        <p className="text-gray-500 text-sm md:text-lg leading-relaxed border-t border-gray-50 pt-4 md:pt-8">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ================= FINAL CTA ================= */}
      <section className="py-12 lg:py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-[#F8FAFC] -z-10"></div>
        <Container size="lg" padX="lg">
          <div className="bg-gray-900 rounded-[2rem] md:rounded-[2.5rem] lg:rounded-[4rem] px-6 py-16 md:px-8 md:py-20 lg:p-32 text-center relative overflow-hidden shadow-2xl">
            {/* Decorative background for CTA */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>

            <div className="flex flex-col gap-8 md:gap-12 items-center relative z-10">
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[0.95] max-w-[56rem]">
                Ready to find the support your family deserves?
              </h2>
              <div className="flex justify-center pt-2 md:pt-8">
                <Link
                  href="#locations"
                  className="px-8 py-5 md:px-12 md:py-6 bg-white text-gray-900 rounded-2xl font-bold uppercase tracking-widest text-[10px] md:text-[11px] hover:bg-primary hover:text-white transition-all shadow-xl"
                >
                  Explore More
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
