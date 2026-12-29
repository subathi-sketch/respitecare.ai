import Link from "next/link";
import Image from "next/image";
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
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Memory Care & Dementia Support | Trusted Memory Care",
  description: "Specialized Alzheimer's Association-recognized dementia care focusing on dignity, safety, and quality of life for seniors in the comfort of home.",
};

export async function TrustedMemoryCareHome({ brand, location }: BrandTemplateProps) {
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
    ? `Specialized ${brand.displayName} in ${cityLabel} That Honors Who They Are`
    : `Specialized ${brand.displayName} That Honors Who They Are`;
  const sub = cityLabel
    ? `Specialized memory care in ${cityLabel} that honors who they are and keeps them safe at home.`
    : `Specialized memory care that honors who they are and keeps them safe at home.`;

  // Sort and filter posts to get a good mix
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);

  const featuredPost = allFeatured.length > 0 ? allFeatured[0] : null;
  const recentPosts = allFeatured.length > 1 ? allFeatured.slice(1, 7) : [];

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? "handbooks";

  return (
    <main>
      <TrustedMemoryCareTheme />
      {/* Blog Hero Section */}
      <Surface pad="xl" variant="default" className="overflow-hidden">
        <Container size="lg" padX="lg" className="px-6 md:px-0">
          <Stack direction="column" className="gap-6 md:gap-10">
            {/* Split Hero Layout */}
            <Grid columns="2" className="min-h-[32rem] gap-y-6 lg:gap-2xl">
              {/* Left Column: Content */}
              <Stack direction="column" className="max-w-[36rem] gap-4 md:gap-8">
                <div className="space-y-4">
                  {/* Framed Tagline (Top and Bottom Lines) */}
                  <div className="inline-block border-y-2 border-[#00A3C4] py-1">
                    <Text
                      size="xs"
                      weight="bold"
                      className="uppercase tracking-[0.2em]"
                      style={{ color: "#007A93" }}
                    >
                      {cityLabel ? `Welcome to ${brand.displayName} ${cityLabel}` : ` ${brand.displayName}`}
                    </Text>
                  </div>

                  {/* High-Impact Headline */}
                  <Heading
                    level={1}
                    size="lg"
                    weight="bold"
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.3] tracking-tight text-[#1C1917] break-words"
                  >
                    {headline}
                  </Heading>

                  {/* Subtext */}
                  <Text size="md" className="leading-relaxed text-lg text-slate-600">
                    {sub}
                  </Text>
                </div>

                {/* Call to Action: Restored Original Buttons */}
                <Stack direction="row" wrap className="gap-4 pt-2 md:pt-4">
                  <Button variant="solid" size="md" radius="full" href={`/${getAlias("story")}`} className="hover:!bg-[#007A93] hover:!text-white">
                    Read caregiver stories
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    radius="full"
                    href="#locations"
                  >
                    Get in touch
                  </Button>
                </Stack>
              </Stack>

              {/* Right Column: Imagery */}
              <div className="relative w-full max-w-[28rem] mx-auto px-4 sm:px-0 self-center">
                <div className="absolute inset-0 bg-[#00A3C4]/10 rounded-[2.5rem] sm:rounded-[4rem] -rotate-2 sm:-rotate-3 scale-105 sm:scale-110" />
                <Surface radius="2xl" className="relative w-full overflow-hidden shadow-2xl border-white border-4 sm:border-8 aspect-[4/3] sm:aspect-square min-h-[220px] xs:min-h-[280px] sm:min-h-auto z-10">
                  <Image
                    src="/assets/memory-care-hero.webp"
                    alt="Happy family with seniors"
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 448px, 448px"
                    className="object-cover"
                  />
                </Surface>
              </div>
            </Grid>

          </Stack>
        </Container>
      </Surface>

      {/* Seamless Featured Section (Reference Style) - Compact Version */}
      {featuredPost && (
        <section className="bg-white border-t border-b border-[var(--border)]">
          <div className="mx-auto flex flex-col lg:flex-row min-h-[26rem] relative overflow-hidden">
            {/* Content Side */}
            <div className="w-full lg:w-1/2 flex items-center p-xl lg:p-2xl lg:pl-16 xl:pl-32 bg-white relative z-20">
              <div className="w-full">
                <div className="flex flex-col gap-6">
                  <h2 className="text-[#333] leading-tight text-3xl lg:text-5xl font-light tracking-tight m-0">
                    {featuredPost.title}
                  </h2>

                  {featuredPost.dek && (
                    <div className="text-slate-600 leading-relaxed font-light text-lg lg:text-xl max-w-[90%] break-words">
                      {featuredPost.dek}
                    </div>
                  )}

                  <div className="pt-4">
                    <a
                      href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`}
                      className="inline-block border-2 border-[#00A3C4] text-[#007A93] hover:bg-[#007A93] hover:text-white px-10 py-3 uppercase tracking-widest text-[10px] font-bold transition-all no-underline"
                    >
                      Read the full story
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Fading Image Side */}
            <div className="relative w-full lg:w-1/2 min-h-[25rem] lg:min-h-full overflow-hidden">
              {/* Perfect Seamless Fade Overlay */}
              <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/5 to-transparent pointer-events-none hidden lg:block" />
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-white via-transparent to-transparent pointer-events-none lg:hidden" />

              {featuredPost.heroImage?.sourceUrl ? (
                <Image
                  src={featuredPost.heroImage.sourceUrl}
                  alt={featuredPost.heroImage.altText || featuredPost.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 bg-slate-50" />
              )}
            </div>

            {/* Bottom Sky Blue Accent Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#00A3C4] z-30" />
          </div>
        </section>
      )}
      {/* Who We Are Section: Premium 3-Image Mosaic Layout */}
      <section className="bg-white py-12 md:py-24 overflow-hidden">
        <Container size="lg" padX="lg" className="px-6 md:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Side: Editorial Content */}
            <Stack direction="column" gap="xl" className="max-w-[34rem]">
              <div className="space-y-6">
                <div className="inline-block border-y border-[#00A3C4] py-1 mb-2">
                  <Text size="xs" weight="bold" className="uppercase tracking-[0.3em]" style={{ color: "#007A93" }}>Our Care</Text>
                </div>
                <Heading level={2} size="lg" weight="bold" className="text-2xl sm:text-3xl lg:text-5xl text-[#1C1917] leading-tight tracking-tight">
                  Care that honors <br /> the person.
                </Heading>
                <Text size="lg" className="text-slate-600 leading-relaxed font-light">
                  We believe that memory care is about more than just safety. It is about preserving the routines, stories, and dignity of the people we serve.
                </Text>
                <Text size="md" className="text-slate-600 leading-relaxed font-light">
                  Our team focuses on simple, daily support that makes life easier for both the senior and their family. We provide compassionate, local care that meets you where you are.
                </Text>
              </div>

              <div>
                <Button
                  variant="outline"
                  size="sm"
                  radius="none"
                  href="/about"
                  className="border-[#00A3C4] !px-6 md:!px-8 !py-3 md:!py-3.5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#007A93] hover:text-white transition-all"
                  style={{ color: '#007A93' }}
                >
                  Our mission
                </Button>
              </div>
            </Stack>

            {/* Right Side: 3-Image Mosaic Animation */}
            <div className="relative h-[28rem] sm:h-[32rem] lg:h-[40rem] w-full">
              {/* Image 1: Main Center-Left (Large) */}
              <div className="absolute top-12 left-0 w-[85%] sm:w-[70%] h-[75%] rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl z-20 border-4 sm:border-8 border-white group transition-transform duration-700 hover:scale-[1.02]">
                <Image
                  src="/assets/who-we-are-1.webp"
                  alt="Compassionate Caregiver"
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 70vw, 35vw"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              {/* Image 2: Top-Right (Small/Overlay) */}
              <div className="absolute top-0 right-0 w-[50%] sm:w-[45%] h-[40%] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-xl z-30 border-2 sm:border-4 border-white animate-float-slow group transition-transform duration-700 hover:translate-x-2">
                <Image
                  src="/assets/who-we-are-2.webp"
                  alt="Happy Family"
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 22vw"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              {/* Image 3: Bottom-Right (Small/Overlay) */}
              <div className="absolute bottom-4 right-4 sm:right-8 w-[45%] sm:w-[40%] h-[35%] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden shadow-xl z-10 border-2 sm:border-4 border-white animate-float-delayed group transition-transform duration-700 hover:-translate-y-2">
                <Image
                  src="/assets/who-we-are-3.webp"
                  alt="Memory Care Activity"
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 20vw"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              {/* Decorative Accents */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#00A3C4]/5 rounded-full blur-3xl z-0" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00A3C4]/10 rounded-full blur-3xl z-0" />
            </div>
          </div>
        </Container>
      </section>

      {/* Section 0: Locations Grid (Premium Card-in-Card Layout) */}
      {!location && locations.length > 0 && (
        <section id="locations" className="bg-slate-50 py-12 md:py-24 border-t border-slate-100 relative">
          <Container size="lg" padX="lg" className="px-6 md:px-0">
            <Stack direction="column" align="center" className="gap-2 md:gap-12">
              <div className="text-center space-y-4 flex flex-col items-center gap-y-4 justify-center">
                <div className="inline-block border-y border-[#00A3C4] py-[2px] mb-1">
                  <Text size="xs" weight="bold" className="uppercase tracking-[0.3em]" style={{ color: "#007A93" }}>Our Network</Text>
                </div>
                <Heading level={2} size="lg" weight="medium" align="center" className="text-2xl sm:text-3xl lg:text-4xl text-[#1C1917] tracking-tight leading-tight text-center justify-center items-center max-w-[16rem] sm:max-w-none mx-auto">
                  Find {brand.displayName} Near You
                </Heading>
              </div>

              {/* Outer Card Frame */}
              <div className="w-full bg-white rounded-[2rem] p-4 lg:p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] border border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {locations.map((l) => {
                    const cityName = l.addressLocality || l.city.split(",")[0];
                    const stateName = l.state || l.addressRegion || "";

                    return (
                      <div
                        key={l.databaseId}
                        className="group bg-white border border-slate-100 p-6 flex flex-col gap-6 transition-all hover:border-[#00A3C4]/30 hover:shadow-md relative"
                      >
                        {/* Corner Icon */}
                        <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-100 group-hover:text-[#007A93] transition-all">
                          <Icon name="MapPin" size="sm" />
                        </div>

                        <div className="space-y-1">
                          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                            {cityName}
                          </h3>
                          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                            {stateName}
                          </span>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-1">
                            <p className="text-[13px] text-slate-600 font-light leading-relaxed">
                              {l.streetAddress}
                            </p>
                            <p className="text-[13px] text-slate-600 font-light">
                              {cityName}, {stateName} {l.postalCode}
                            </p>
                          </div>

                          {l.phone && (
                            <a
                              href={`tel:${l.phone.replace(/[^+0-9]/g, "")}`}
                              className="flex items-center gap-3 text-slate-900 hover:text-[#007A93] transition-colors"
                            >
                              <Icon name="Phone" size="sm" className="opacity-40" />
                              <span className="text-sm font-bold tracking-tight">{l.phone}</span>
                            </a>
                          )}
                        </div>

                        <div className="mt-auto pt-6 border-t border-slate-50">
                          <Link
                            href={`https://${l.slug}.${brand.domain}/`}
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#007A93] hover:gap-4 transition-all"
                          >
                            View resources for {cityName} <span className="text-lg">→</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Stack>
          </Container>
          {/* Solid Sky Blue Brand Border */}
          <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#00A3C4]" />
        </section>
      )}

      {/* Section 1: Latest Articles (Full Width Grid) */}
      <section className="bg-white py-12 md:py-24 border-t border-slate-100">
        <Container size="lg" padX="lg" className="px-6 md:px-0">
          <Stack direction="column" gap="xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 border-slate-100">
              <div className="space-y-2">
                <div className="inline-block border-y border-[#00A3C4] py-[2px] mb-1">
                  <Text size="xs" weight="bold" className="uppercase tracking-[0.3em]" style={{ color: "#007A93" }}>The Journal</Text>
                </div>
                <Heading level={2} size="lg" weight="medium" className="text-2xl sm:text-3xl lg:text-4xl text-[#1C1917] tracking-tight leading-tight">
                  Latest Insights
                </Heading>
              </div>
              <Link href={`/${getAlias("story")}`} className="text-xs uppercase tracking-[0.2em] font-bold text-[#007A93] hover:opacity-80 pb-1 w-fit self-start sm:self-auto">
                View All Articles &rarr;
              </Link>
            </div>

            {recentPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
                {recentPosts.map((p) => (
                  <Link
                    key={p.databaseId}
                    href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                    className="group space-y-6"
                  >
                    <div className="aspect-[4/3] relative overflow-hidden bg-slate-50">
                      {p.heroImage?.sourceUrl ? (
                        <Image
                          src={p.heroImage.sourceUrl}
                          alt={p.heroImage.altText || p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                          <Icon name="Image" size="lg" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#007A93]">
                        {p.kindSlug === "guide" ? "Guide" : "Story"}
                      </span>
                      <h3 className="text-[#1C1917] text-xl font-medium leading-snug group-hover:text-[#007A93] transition-colors">
                        {p.title}
                      </h3>
                      {p.dek && (
                        <p className="text-slate-600 text-sm leading-relaxed font-light line-clamp-3">
                          {p.dek}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center">
                <Text color="muted">More resources are currently in development.</Text>
              </div>
            )}
          </Stack>
        </Container>
      </section>
      {/* Section 2: Services & Ways to Help (Modern Card Grid) */}
      {services.length > 0 && (
        <section className="bg-white py-10 md:py-16 lg:py-20 border-t border-b border-slate-100">
          <Container size="lg" padX="lg" className="px-6 md:px-0">
            <Stack direction="column" gap="xl">
              <div className="text-center space-y-4 max-w-5xl mx-auto w-full flex flex-col items-center">
                <div className="inline-block border-y border-[#00A3C4] py-1 mb-1">
                  <Text size="xs" weight="bold" className="uppercase tracking-[0.3em]" style={{ color: "#007A93" }}>Support Options</Text>
                </div>
                <Heading
                  level={2}
                  size="xl"
                  weight="bold"
                  align="center"
                  className="text-3xl lg:text-4xl text-[#1C1917] tracking-tight leading-tight w-full"
                >
                  Ways we can help you today
                </Heading>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                {services.map((s) => (
                  <Surface
                    key={s.databaseId}
                    variant="default"
                    radius="lg"
                    border
                    className="p-8 flex flex-col gap-6 hover:shadow-xl hover:border-[#00A3C4]/20 transition-all hover:-translate-y-1 group bg-white"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#00A3C4]/5 flex items-center justify-center group-hover:bg-[#007A93] transition-colors duration-500">
                      <Icon
                        name={resolveServiceIcon(s.title, s.icon) as any}
                        size="md"
                        className="text-[#007A93] group-hover:text-white transition-colors duration-500"
                      />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-[#1C1917] tracking-tight group-hover:text-[#007A93] transition-colors">
                        {s.title}
                      </h3>
                      {s.summary && (
                        <p className="text-sm text-slate-600 leading-relaxed font-light line-clamp-4">
                          {s.summary}
                        </p>
                      )}
                    </div>
                    <div className="mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-bold text-[#007A93] uppercase tracking-widest flex items-center gap-2">
                        Learn More <Icon name="ArrowRight" size="sm" />
                      </span>
                    </div>
                  </Surface>
                ))}
              </div>
            </Stack>
          </Container>
        </section>
      )}

      {/* Section 4: Final Impact CTA (Sky Blue Version) */}
      <section className="bg-[#007A93] py-10 md:py-20 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-40 -mt-40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/5 rounded-full -ml-40 -mb-40 blur-3xl" />

        <Container size="lg" padX="lg" className="px-6 md:px-0">
          <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
            <Stack direction="column" gap="lg" align="center" className="w-full">
              <div className="space-y-4 w-full flex flex-col items-center">
                <Heading
                  level={2}
                  size="lg"
                  weight="bold"
                  color="inverse"
                  align="center"
                  className="text-2xl sm:text-3xl lg:text-5xl tracking-tight leading-[1.1] w-full"
                >
                  Ready to take the next step?
                </Heading>
                <Text
                  size="lg"
                  color="inverse"
                  className="text-white text-lg lg:text-xl font-light leading-relaxed w-full"
                >
                  Our {cityLabel || ""} memory care coordinators are available to answer your questions and build a personalized care plan for your loved one.
                </Text>
              </div>

              <Stack direction="row" gap="md" wrap className="justify-center pt-4">
                <Button
                  variant="solid"
                  size="sm"
                  radius="none"
                  href="/about"
                  className="bg-white !px-6 md:!px-8 !py-3 md:!py-3.5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-slate-50 transition-all shadow-2xl"
                  style={{ color: '#FFFFFF' }}
                >
                  Learn about
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  radius="none"
                  href={`/${getAlias("story")}`}
                  className="border-white !px-6 md:!px-8 !py-3 md:!py-3.5 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white hover:text-[#007A93] transition-all"
                  style={{ color: '#FFFFFF' }}
                >
                  Read Stories
                </Button>
              </Stack>
            </Stack>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      {/* FAQs */}
      {faqs.length > 0 && (
        <Surface variant="default" pad="2xl" className="bg-white py-10 md:py-16 lg:py-24">
          <Container size="lg" padX="lg" className="px-6 md:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Left Column: Questions */}
              <div className="order-2 lg:order-1">
                <Stack direction="column" gap="sm">
                  {faqs.map((faq) => (
                    <Surface key={faq.databaseId} variant="default" radius="sm" border className="overflow-hidden group transition-all duration-500 hover:bg-[#F0F9FF] border-sky-100/50 hover:border-sky-200 cursor-default">
                      <div className="flex flex-col">
                        <div className="flex items-center justify-between py-5 px-6 gap-md relative">
                          {/* Active Accent Bar on Hover */}
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00A3C4] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />

                          <Text size="sm" weight="medium" className="text-[#334155] group-hover:text-[#1A3A42] pl-2 transition-colors">
                            {faq.question}
                          </Text>
                          <div className="text-[#007A93] transition-transform duration-500 group-hover:rotate-180">
                            <Icon name="ChevronDown" size="sm" />
                          </div>
                        </div>

                        {/* Animated Answer Container on Hover */}
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                          <div className="overflow-hidden">
                            <div className="px-6 pb-6 pt-0 ml-3 border-l-2 border-gray-100/50">
                              <Text size="sm" className="text-slate-600 leading-relaxed">
                                {faq.answer}
                              </Text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Surface>
                  ))}
                </Stack>
              </div>

              {/* Right Column: Title & Image */}
              <div className="order-1 lg:order-2 lg:pl-12 flex justify-center">
                <Stack
                  direction="column"
                  gap="md"
                  align="center"
                  className="text-center w-full max-w-[520px]"
                >
                  <div className="inline-block border-y border-[#00A3C4] py-[2px]">
                    <Text
                      weight="bold"
                      className="uppercase tracking-[0.18em] text-[12px] leading-none"
                      style={{ color: "#007A93" }}
                    >
                      Frequently Asked Questions
                    </Text>
                  </div>

                  <Heading
                    level={2}
                    weight="bold"
                    className="
          text-[68px]
          leading-[0.95]
          tracking-tight
          text-black
          max-w-[520px]
        "
                  >
                    Get the Answers You Need
                    <span className="text-[#007A93]">.</span>
                  </Heading>

                  <Text
                    className="
        text-[18px]
        leading-[1.25]
        text-slate-600
        font-medium
        max-w-[500px]
      "
                  >
                    Have questions about memory care? Explore our FAQs for clear,
                    concise answers to help you make informed decisions about your
                    care options.
                  </Text>

                  <div className="relative mt-4 w-full max-w-[380px]">
                    <Image
                      src="/assets/thinking_caregiver-removebg-preview.webp"
                      alt="Thinking caregiver"
                      width={500}
                      height={500}
                      sizes="(max-width: 640px) 88vw, 380px"
                      className="w-full h-auto"
                    />
                  </div>
                </Stack>
              </div>

            </div>
          </Container>
        </Surface>
      )}
    </main>
  );
}

