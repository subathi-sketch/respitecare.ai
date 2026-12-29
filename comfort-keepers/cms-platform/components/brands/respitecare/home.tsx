import { Suspense } from "react";
import type { CSSProperties } from "react";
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
import { BrandImage } from "./media";
import { a11yTheme } from "./theme";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import {
  getServicesForBrand,
  getFaqsForBrand,
} from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getPublicLocationsForBrand } from "@/lib/wp/location-loader";
import { resolveServiceIcon } from "@/lib/brands/icons";
import { hasUnverifiedAvailability } from "@/lib/brands/respitecare";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Respite Care Services | Comfort Keepers®",
  description: "Temporary relief for primary caregivers. Our specially trained caregivers provide quality respite care so you can recharge while your loved one receives expert support.",
};

export function RespiteCareHome({ brand, location }: BrandTemplateProps) {
  return (
    <main
      style={
        {
          fontFamily: "var(--brand-font-body, sans-serif)",
          ...a11yTheme,
        } as CSSProperties
      }
    >
      <section className="bg-[#f9f6fd] py-12 md:py-20">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
            <div className="space-y-6">
              <h1 className="max-w-[13ch] font-display text-5xl font-bold leading-[1.04] tracking-tight text-text sm:text-6xl lg:text-7xl">
                A break for <span className="text-primary">family caregivers.</span>
              </h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-text-muted sm:text-xl">
                Explore respite care options, prepare for a visit, and find local offices you can contact.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href={!location ? "#locations" : "/contact"} className="rounded-full bg-[#176447] px-6 py-3.5 font-bold text-white hover:bg-[#104b35]">
                  Find a local office
                </Link>
                <Link href="/handbooks" className="font-semibold text-[#176447] underline decoration-[#76ab94] underline-offset-4 hover:text-primary">
                  Explore the guides
                </Link>
              </div>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-t-[5rem] rounded-b-2xl bg-[#e4f5eb] sm:rounded-t-[8rem] lg:aspect-[4/5]">
              <BrandImage src="/assets/respite-home-sunroom-828.webp" sources="/assets/respite-home-sunroom-420.webp 420w, /assets/respite-home-sunroom-640.webp 640w, /assets/respite-home-sunroom-828.webp 828w, /assets/respite-home-sunroom.webp 1250w" alt="A woman and her adult son tending a houseplant together" className="object-[center_39%]" sizes="(min-width: 1024px) 43vw, 90vw" priority />
            </div>
          </div>
        </Container>
      </section>
      <section className="border-y border-border bg-[#edf7f0] py-9 md:py-12">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">What is respite care?</h2>
              <p className="max-w-[46rem] leading-relaxed text-text-muted">
                Respite care is short-term support for the person you care for. It gives you time to rest, attend an appointment, or take care of other responsibilities.
              </p>
            </div>
            <Link href="/caregivers" className="justify-self-start font-semibold text-[#176447] underline underline-offset-4">Read caregiver stories</Link>
          </div>
        </Container>
      </section>

      <Suspense fallback={<div className="min-h-40" aria-hidden="true" />}>
        <RespiteCareHomeContent brand={brand} location={location} />
      </Suspense>
    </main>
  );
}

async function RespiteCareHomeContent({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  const [serviceCards, faqCards, posts, locations] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getPublicLocationsForBrand(brand),
  ]);
  const services = serviceCards.filter((service) => !hasUnverifiedAvailability(service.summary || ""));
  const faqs = faqCards.filter((faq) => !hasUnverifiedAvailability(faq.answer));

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
    <>
      {!location && locations.length === 0 && (
        <section id="locations" className="scroll-mt-32 p-6 text-center">
          <Link href="/contact" className="font-semibold text-primary underline">View contact options</Link>
        </section>
      )}
      {/* Locations Section - Enhanced 4-Column Grid */}
      {
        !location && locations.length > 0 && (
          <Surface id="locations" pad="2xl" variant="muted" className="scroll-mt-32 border-y border-border bg-white">
            <Container size="lg" padX="lg">
              <Stack direction="column" gap="xl" align="center" className="mb-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name="MapPin" size="sm" color="primary" />
                </div>
                <Heading level={2} size="xl" weight="bold" align="center" className="text-4xl lg:text-5xl tracking-tight text-slate-900">
                  Find Respite Care Near You
                </Heading>
                <Text size="md" color="muted" className="text-center max-w-[30rem]" style={{ color: "var(--brand-muted-text-strong)" }}>
                  Choose a city to see local respite care resources and contact options.
                </Text>
              </Stack>

              <Grid columns="4" gap="md">
                {locations.map((l) => {
                  const cityName = l.addressLocality || (l.city?.split(",")[0]) || "Unknown City";
                  const stateName = l.state || l.addressRegion || "";
                  const phone = l.phone;

                  return (
                    <Surface
                      key={l.databaseId}
                      pad="lg"
                      radius="2xl"
                      border
                      className="bg-white group hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col h-full"
                    >
                      <Stack direction="column" gap="md" className="h-full">
                        <div className="flex justify-between items-start">
                          <Stack direction="column" gap="none">
                            <Heading level={3} size="sm" weight="bold" className="text-slate-900 group-hover:text-primary transition-colors">
                              {cityName}
                            </Heading>
                            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">
                              {stateName}
                            </Text>
                          </Stack>
                          <Icon name="Navigation" size="sm" className="text-slate-300 group-hover:text-primary transition-colors" />
                        </div>

                        <Text size="xs" className="text-slate-600 leading-relaxed font-light flex-1">
                          {l.streetAddress}<br />
                          {cityName}, {stateName} {l.postalCode}
                        </Text>

                        <div className="pt-4 border-t border-slate-50 space-y-3">
                          {phone && (
                            <Link
                              href={`tel:${phone.replace(/[^+0-9]/g, "")}`}
                              className="flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-primary transition-colors"
                            >
                              <Icon name="Phone" size="sm" color="primary" />
                              {phone}
                            </Link>
                          )}
                          <Link
                            href={`https://${l.slug}.${brand.domain}/`}
                            className="flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                          >
                            View resources for {cityName} <Icon name="ArrowRight" size="sm" className="shrink-0" />
                          </Link>
                        </div>
                      </Stack>
                    </Surface>
                  );
                })}
              </Grid>
            </Container>
          </Surface>
        )
      }

      {/* Tailored Care Options Section - Dynamic & Authoritative */}
      <Surface pad="2xl" variant="default" className="relative border-y border-slate-100">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl" align="center" className="mb-20">
            <div className="inline-block border-y border-primary/20 py-1 px-4 mb-2">
              <Text size="sm" color="primary" weight="bold" className="uppercase tracking-[0.2em]">Flexible Support</Text>
            </div>
            <Heading level={2} size="xl" weight="bold" align="center" className="max-w-[40rem] text-slate-900">
              The kind of break that actually fits your week.
            </Heading>
          </Stack>

          {/* Decorative Flow Lines */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-[18rem] w-full max-w-[1000px] h-12 pointer-events-none z-0">
            <div className="absolute top-0 left-[16.6%] right-[16.6%] h-px bg-slate-200" />
            <div className="absolute top-0 left-[16.6%] w-px h-full bg-slate-200" />
            <div className="absolute top-0 left-1/2 w-px h-full bg-slate-200" />
            <div className="absolute top-0 right-[16.6%] w-px h-full bg-slate-200" />
          </div>

          {services.length > 0 ? (
            <Grid columns={services.length >= 3 ? "3" : services.length === 2 ? "2" : "1"} gap="lg" className="relative z-10">
              {services.slice(0, 3).map((s) => (
                <Surface
                  key={s.databaseId}
                  pad="xl"
                  radius="2xl"
                  border
                  className="group transition-all duration-500 hover:border-primary/50 hover:bg-primary/[0.02] hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col h-full bg-white"
                >
                  <Stack direction="column" gap="lg" className="h-full">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center transition-colors duration-500 group-hover:bg-primary shrink-0">
                      <Icon name={resolveServiceIcon(s.title, s.icon) as any} size="md" className="text-primary transition-colors duration-500 group-hover:text-white" />
                    </div>

                    <Stack direction="column" gap="md" className="flex-1">
                      <Heading
                        level={3}
                        size="md"
                        weight="bold"
                        className="transition-colors duration-500 group-hover:text-primary text-slate-900 tracking-tight"
                      >
                        {s.title}
                      </Heading>
                      <Text
                        size="sm"
                        className="text-slate-600 leading-relaxed font-light line-clamp-4"
                      >
                        {s.summary}
                      </Text>
                    </Stack>

                  </Stack>
                </Surface>
              ))}
            </Grid>
          ) : (
            <div className="text-center py-12">
              <Text color="muted">Discover our flexible respite options.</Text>
            </div>
          )}
        </Container>
      </Surface>

      {/* Support Process Section - Editorial Redesign (Full-Bleed Right) */}
      <Surface pad="none" variant="default" className="bg-[#fcfcfc] overflow-hidden relative border-y border-slate-100">
        <Container size="lg" padX="lg" className="relative z-10">
          <div className="flex flex-col lg:flex-row items-stretch gap-0">

            {/* Left side: Content & Steps */}
            <div className="flex-1 py-10 md:py-20 lg:pr-20">
              <Stack direction="column" gap="none" className="gap-8 md:gap-16">
                <div className="space-y-4 md:space-y-6">
                  <Text size="sm" color="primary" weight="bold" className="uppercase tracking-[0.3em]">The Support Process</Text>
                  <Heading level={2} size="xl" weight="bold" className="text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1]">
                    Getting your break <br />is simple.
                  </Heading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 pt-6 md:pt-12">
                  {[
                    { step: "01", title: "Discuss your care needs", desc: "Tell the local office about your routine and the support your loved one needs." },
                    { step: "02", title: "Expert Matching", desc: "We pair you with a caregiver who has the right skills and personality for your home." },
                    { step: "03", title: "Regular Relief", desc: "Scheduled breaks begin, giving you the time you need to recharge and rest." }
                  ].map((s, i) => (
                    <div
                      key={i}
                      className="group flex flex-row md:flex-col gap-4 items-start p-6 rounded-2xl bg-white border border-slate-100 shadow-sm relative overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
                    >
                      {/* Left Accent Glow Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/0 group-hover:bg-primary transition-all duration-500" />

                      {/* Number Badge */}
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-[var(--brand-primary-strong)] font-bold text-lg shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm shadow-primary/5">
                        {s.step}
                      </div>

                      {/* Content */}
                      <div className="space-y-2">
                        <Heading level={3} size="sm" weight="bold" className="text-slate-900 tracking-tight">
                          {s.title}
                        </Heading>
                        <Text className="text-slate-600 text-[13px] leading-relaxed font-light">
                          {s.desc}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </Stack>
            </div>

            {/* Spacer for the absolute image on large screens */}
            <div className="hidden lg:block lg:w-1/3" />

          </div>
        </Container>

        {/* Full-Bleed Right Image */}
        <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-1/3 z-0">
          <div className="relative h-full w-full bg-slate-100">
            <BrandImage
              src="/assets/respite-care-support.webp"
              sizes="33vw"
              className="grayscale mix-blend-multiply opacity-60"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#fcfcfc] via-transparent to-transparent" />
          </div>
        </div>
      </Surface>

      {/* Why Families Trust Us Section - Editorial Enhancement */}
      <Surface pad="2xl" variant="default" className="border-b border-slate-100 bg-white">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-20 items-center py-0 md:py-10">

            {/* Left: Narrative & Grid */}
            <div className="flex-1 space-y-12">
              <Stack direction="column" gap="md">
                <Text size="sm" color="primary" weight="bold" className="uppercase tracking-[0.3em]">Planning respite care</Text>
                <Heading level={2} size="xl" weight="bold" className="text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1]">
                  Know what to ask before booking care.
                </Heading>
                <Text size="lg" className="text-slate-600 leading-relaxed font-light max-w-[36rem]">
                  Talk through your loved one’s routine and support needs with the local office. Ask what the office can provide for the dates you need.
                </Text>
              </Stack>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                {[
                  { title: "Caregiver qualifications", desc: "Ask about training, screening, and who will provide care.", icon: "ShieldCheck" },
                  { title: "Care needs", desc: "Share your loved one’s routine and what help they need.", icon: "FileText" },
                  { title: "Scheduling", desc: "Confirm available hours and minimum visit lengths.", icon: "MapPin" },
                  { title: "Backup arrangements", desc: "Ask whom to contact if plans change or a caregiver is unavailable.", icon: "Heart" }
                ].map((item, i) => (
                  <Stack key={i} direction="row" gap="md" className="group cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                      <Icon name={item.icon as any} size="sm" color="primary" className="transition-transform duration-300 group-hover:rotate-6 shrink-0" />
                    </div>
                    <Stack direction="column" gap="xs">
                      <Text size="md" weight="bold" className="text-slate-900 tracking-tight transition-colors duration-300 group-hover:text-primary">{item.title}</Text>
                      <Text size="sm" className="text-slate-600 leading-snug font-light">{item.desc}</Text>
                    </Stack>
                  </Stack>
                ))}
              </div>
            </div>

            {/* Right: Office contact */}
            <div className="lg:w-[30rem] w-full">
              <div className="relative p-12 bg-slate-50/50 rounded-[3rem] border-2 border-dashed border-slate-200 overflow-hidden group hover:border-primary/30 transition-colors duration-500">
                {/* Background Glow */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors duration-500" />

                <Stack direction="column" gap="xl" align="center" className="text-center relative z-10">
                  <div className="w-24 h-24 rounded-full bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon name="Award" size="lg" color="primary" />
                  </div>
                  <div className="space-y-4">
                    <Heading level={3} size="md" weight="bold" className="text-2xl text-slate-900 tracking-tight">Questions for your local office?</Heading>
                    <Text size="md" className="text-slate-600 leading-relaxed font-light">
                      Ask the office about credentials, availability, and the support it can provide.
                    </Text>
                  </div>
                  <Button variant="solid" size="lg" href="/contact" className="w-full rounded-2xl shadow-lg shadow-primary/20">
                    Contact us
                  </Button>
                </Stack>
              </div>
            </div>

          </div>
        </Container>
      </Surface>

      {/* Featured Post (if available) */}
      {
        featuredPost && (
          <Surface pad="2xl" variant="default" className="pt-0">
            <Container size="lg" padX="lg">
              <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`} className="block group">
                <Surface variant="muted" radius="lg" border className="overflow-hidden hover:opacity-95 transition-opacity">
                  <Grid columns="2" className="min-h-[24rem] overflow-hidden">
                    <div className="relative h-full min-h-[16rem]">
                      {featuredPost.heroImage?.sourceUrl ? (
                        <BrandImage
                          src={featuredPost.heroImage.sourceUrl}
                          alt={featuredPost.heroImage.altText || featuredPost.title}
                          sizes="(max-width: 1023px) 100vw, 50vw"
                          className="object-center"
                        />
                      ) : (
                        <div className="absolute inset-0 w-full h-full bg-[var(--surface-muted)] flex items-center justify-center">
                          <Icon name="Image" size="lg" color="muted" />
                        </div>
                      )}
                    </div>
                    <Stack direction="column" gap="lg" className="p-2xl justify-center">
                      <Text size="sm" color="primary" weight="bold" className="uppercase tracking-wide">
                        Featured {featuredPost.kindSlug === "guide" ? "Guide" : "Story"}
                      </Text>
                      <Heading level={2} size="xl" weight="bold" className="group-hover:text-[var(--primary)] transition-colors">
                        {featuredPost.title}
                      </Heading>
                      {featuredPost.dek && (
                        <Text
                          size="md"
                          color="muted"
                          style={{ color: "var(--brand-muted-text-strong)" }}
                        >
                          {featuredPost.dek}
                        </Text>
                      )}
                      <Stack direction="row" gap="sm" align="center" className="mt-auto pt-lg">
                        {featuredPost.author && (
                          <Text size="sm" color="text" weight="medium">
                            {featuredPost.author.name}
                          </Text>
                        )}
                        {featuredPost.readTimeMinutes && (
                          <Text size="sm" color="muted">
                            · {featuredPost.readTimeMinutes} min read
                          </Text>
                        )}
                      </Stack>
                    </Stack>
                  </Grid>
                </Surface>
              </Link>
            </Container>
          </Surface>
        )
      }

      {/* Main Layout: Recent Posts/Content + Sidebar */}
      <Surface pad="2xl" variant="muted">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-2xl">

            {/* Left Column: Main Content */}
            <div className="flex-1 min-w-0 flex flex-col gap-2xl">

              {/* Latest Articles */}
              <Stack direction="column" gap="xl">
                <Heading level={2} size="lg" weight="bold" className="border-b pb-md border-[var(--border)]">
                  Latest Insights from our Journal
                </Heading>

                {recentPosts.length > 0 ? (
                  <Grid columns="2" gap="lg">
                    {recentPosts.map((p) => (
                      <Link
                        key={p.databaseId}
                        href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                        className="group block"
                      >
                        <Surface variant="default" radius="md" border className="h-full overflow-hidden hover:opacity-95 transition-opacity">
                          <Stack direction="column" gap="md">
                            {p.heroImage?.sourceUrl ? (
                              <div className="aspect-[16/10] relative w-full overflow-hidden bg-surface-muted">
                                <BrandImage
                                  src={p.heroImage.sourceUrl}
                                  alt={p.heroImage.altText || p.title}
                                  sizes="(max-width: 767px) 45vw, (max-width: 1023px) 45vw, 400px"
                                  className="transition-transform group-hover:scale-105"
                                />
                              </div>
                            ) : (
                              <div className="aspect-[16/10] bg-[var(--surface-muted)] flex items-center justify-center">
                                <Icon name="Image" size="md" color="muted" />
                              </div>
                            )}
                            <Stack direction="column" gap="sm" className="p-lg">
                              <Text
                                size="xs"
                                color="primary"
                                weight="medium"
                                className="uppercase tracking-widest"
                              >
                                {p.kindSlug === "guide" ? "Guide" : "Story"}
                                {p.readTimeMinutes ? ` · ${p.readTimeMinutes} min read` : ""}
                              </Text>
                              <Heading level={3} size="sm" weight="bold" color="primary">
                                {p.title}
                              </Heading>
                              {p.dek && (
                                <Text size="sm" color="muted" className="line-clamp-2">
                                  {p.dek}
                                </Text>
                              )}
                            </Stack>
                          </Stack>
                        </Surface>
                      </Link>
                    ))}
                  </Grid>
                ) : (
                  <Surface pad="xl" variant="default" radius="md" border>
                    <Stack direction="column" gap="md" align="center" className="text-center">
                      <Icon name="BookOpen" size="lg" color="muted" />
                      <Heading level={3} size="md" weight="medium">
                        More resources coming soon
                      </Heading>
                      <Text size="sm" color="muted">
                        We are currently preparing new insights and guides.
                      </Text>
                    </Stack>
                  </Surface>
                )}
              </Stack>


            </div>

            {/* Right Column: Sidebar */}
            <aside className="w-full lg:w-[24rem] flex-shrink-0">
              <Stack direction="column" gap="xl">

                {/* About widget */}
                <Surface pad="lg" variant="default" radius="md" border>
                  <Stack direction="column" gap="md">
                    <Heading level={3} size="md" weight="bold">
                      About {brand.displayName}
                    </Heading>
                    <Text size="sm" color="muted" className="leading-relaxed">
                      Respite care is the transfer of primary caregiving responsibilities to a professional caregiver to provide you with temporary relief while ensuring your loved one receives quality care.
                    </Text>
                    <Link href="/about" className="text-sm font-medium text-[var(--primary)] hover:underline">
                      About RespiteCare.ai &rarr;
                    </Link>
                  </Stack>
                </Surface>

                {/* Services Widget */}
                {services.length > 0 && (
                  <Stack direction="column" gap="md">
                    <Heading level={3} size="sm" weight="bold" className="uppercase tracking-wider text-[var(--text-muted)]">
                      Ways we can help
                    </Heading>
                    <Stack direction="column" gap="sm">
                      {services.map((s) => (
                        <Surface key={s.databaseId} pad="md" variant="default" radius="md" border>
                          <Stack direction="row" gap="md" align="center">
                            <Icon name={resolveServiceIcon(s.title, s.icon) as any} size="md" color="primary" />
                            <Stack direction="column" className="gap-0">
                              <Text size="sm" weight="medium">
                                {s.title}
                              </Text>
                              {s.summary && (
                                <Text size="xs" color="muted" className="line-clamp-2">
                                  {s.summary}
                                </Text>
                              )}
                            </Stack>
                          </Stack>
                        </Surface>
                      ))}
                    </Stack>
                  </Stack>
                )}

                {/* CTA Widget */}
                <Surface pad="lg" variant="primary" radius="md">
                  <Stack direction="column" gap="md">
                    <Heading
                      level={3}
                      size="md"
                      weight="bold"
                      color="inverse"
                      className="tracking-tight"
                    >
                      Start your journey to relief today.
                    </Heading>
                    <Text
                      size="lg"
                      color="inverse"
                      className="text-white text-lg lg:text-xl font-light leading-relaxed w-full"
                    >
                      Connect with a local Comfort Keepers® office to create a customized respite care plan that gives you the time you need to rest and recharge.
                    </Text>
                  </Stack>

                  <Stack direction="row" gap="md" wrap className="justify-center pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      radius="none"
                      href="/about"
                      className="px-6 md:px-14 py-4 md:py-6 uppercase tracking-[0.2em] text-[10px] font-black hover:bg-white/10 transition-all shadow-2xl border-white border-2"
                      style={{ color: 'white' }}
                    >
                      Get a Custom Care Plan
                    </Button>
                  </Stack>
                </Surface>

              </Stack>
            </aside>
          </div>
        </Container>
      </Surface>


      {/* FAQ Section - Premium Numbered Layout */}
      {
        faqs.length > 0 && (
          <Surface variant="default" pad="2xl" className="bg-white border-t border-slate-100">
            <Container size="lg" padX="lg">
              <div className="max-w-[56rem] mx-auto w-full">
                <Stack direction="column" gap="none" className="gap-8 md:gap-16">
                  <div className="text-center space-y-4">
                    <Heading level={2} size="xl" weight="bold" align="center" className="text-4xl lg:text-5xl text-slate-900 tracking-tight">
                      Frequently Asked Questions
                    </Heading>
                    <Text size="md" className="text-slate-600 max-w-[32rem] mx-auto leading-relaxed">
                      Everything you need to know about our respite care services and how we support your family.
                    </Text>
                  </div>

                  <div className="relative">
                    {/* Decorative Vertical Connector Line */}
                    <div className="absolute left-[3.25rem] top-8 bottom-8 w-px bg-slate-100 hidden md:block" />

                    <Stack direction="column" gap="md">
                      {faqs.map((faq, index) => {
                        const number = (index + 1).toString().padStart(2, '0');
                        return (
                          <Surface
                            key={faq.databaseId}
                            variant="default"
                            radius="2xl"
                            border
                            className="overflow-hidden transition-all duration-500 hover:border-primary/50 hover:bg-primary/[0.02] group relative z-10 bg-white"
                          >
                            <details className="group">
                              <summary className="cursor-pointer list-none flex items-center p-4 md:p-8 gap-4 md:gap-10">
                                <div className="relative">
                                  <div className="absolute -inset-4 bg-primary/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                                  <Text className="text-2xl font-bold text-primary/40 group-hover:text-primary transition-all duration-500 leading-none relative z-10 inline-block group-hover:scale-110">
                                    {number}
                                  </Text>
                                </div>
                                <Heading
                                  level={3}
                                  size="sm"
                                  weight="bold"
                                  className="text-slate-900 flex-1 tracking-tight text-xl transition-colors duration-500 group-hover:text-primary"
                                >
                                  {faq.question}
                                </Heading>
                                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center transition-all duration-500 group-hover:bg-primary group-hover:border-primary shrink-0">
                                  <Icon name="ChevronDown" size="sm" className="text-slate-400 transition-colors duration-500 group-hover:text-white group-open:rotate-180" />
                                </div>
                              </summary>
                              <div className="px-6 md:px-28 pb-6 md:pb-10">
                                <div className="pl-4 md:pl-10 border-l-2 border-primary/20">
                                  <Text size="lg" className="text-slate-600 leading-relaxed font-light">
                                    {faq.answer}
                                  </Text>
                                </div>
                              </div>
                            </details>
                          </Surface>
                        );
                      })}
                    </Stack>
                  </div>
                </Stack>
              </div>
            </Container>
          </Surface>
        )
      }
    </>
  );
}
