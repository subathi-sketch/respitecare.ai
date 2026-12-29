import Link from "next/link";
import Image from "next/image";
import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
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
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Veterans Home Care | Dedicated Support for Our Heroes",
  description: "Providing compassionate, high-standard in-home care for veterans and their families. Connecting you with dedicated support, real resources, and VA benefit assistance.",
};

export async function VeteransHomeCareHome({ brand, location }: BrandTemplateProps) {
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
  const headline = "Care for Veterans Who Served Our Country";
  const sub = cityLabel
    ? `Learn about home care for veterans. Get your VA benefits. Find veteran-friendly care. Get specialized veteran care in $${cityLabel}.`
    : "Learn about home care for veterans. Get your VA benefits. Find veteran-friendly care. Professional in-home care for veterans and their families across the country.";

  // Sort and filter posts to get a good mix
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);

  const featuredPost = allFeatured.length > 0 ? allFeatured[0] : null;
  const [, ...recentPosts] = allFeatured;

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? (kindSlug === "story" ? "caregivers" : "handbooks");

  return (
    <main>
      {/* Blog Hero Section */}
      <Surface pad="2xl" variant="default">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl">
            <Stack direction="row" gap="xl" align="center" className="min-h-[48rem] py-xl">
              <Stack direction="column" gap="lg" className="flex-1">
                <Stack direction="column" gap="md">
                  {cityLabel && (
                    <Text
                      size="sm"
                      color="primary"
                      weight="bold"
                      className="uppercase tracking-[0.2em] opacity-70"
                    >
                      Expert care in {cityLabel}
                    </Text>
                  )}
                  <Heading level={1} size="display" weight="bold" className="leading-[1.1] tracking-tight text-stone-900 md:text-display">
                    {headline}
                  </Heading>
                  <Text size="lg" className="max-w-[32rem] leading-relaxed text-stone-600">
                    {sub}
                  </Text>
                </Stack>

                {/* Professional Trust & VA Benefits Indicators */}
                <div className="flex flex-col gap-sm pt-sm sm:flex-row sm:items-center sm:gap-lg md:gap-xl">
                  <div className="flex items-center gap-xs shrink-0">
                    <Icon name="ShieldCheck" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">VA Benefit Help</Text>
                  </div>
                  <div className="flex items-center gap-xs shrink-0">
                    <Icon name="Heart" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">Dedicated Caregivers</Text>
                  </div>
                  <div className="flex items-center gap-xs shrink-0">
                    <Icon name="CheckCircle" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">Personalized Support</Text>
                  </div>
                </div>
              </Stack>

              <div className="flex-1 relative hidden lg:flex items-center justify-center">
                {/* Decorative circles */}
                <div className="absolute inset-0 bg-primary/5 rounded-full scale-90 blur-3xl" />

                {/* Main Circular Image */}
                <div className="relative w-[32rem] h-[32rem] xl:w-[40rem] xl:h-[40rem]">
                  <div className="absolute inset-0 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                    <Image
                      src="/what-is-veterans-home-care.webp"
                      alt="Veterans Home Care"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 1200px) 512px, 640px"
                      className="object-cover"
                    />
                  </div>
                  {/* Icon badge */}
                  <div className="absolute top-0 right-10 w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg border-4 border-white">
                    <Icon name="Heart" size="md" className="text-white" />
                  </div>
                </div>
              </div>
            </Stack>

            {/* Featured Post (if available) */}
            {featuredPost && (
              <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`} className="block group">
                <Surface variant="muted" radius="lg" border className="overflow-hidden hover:opacity-95 transition-opacity">
                  <Grid columns="2" className="min-h-[24rem] overflow-hidden">
                    <div className="relative h-full min-h-[16rem]">
                      {featuredPost.heroImage?.sourceUrl ? (
                        <Image
                          src={featuredPost.heroImage.sourceUrl}
                          alt={featuredPost.heroImage.altText || featuredPost.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-cover object-top"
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
                      <Heading level={2} size="xl" weight="bold" className="group-hover:text-primary transition-colors text-stone-900">
                        {featuredPost.title}
                      </Heading>
                      {featuredPost.dek && (
                        <Text size="md" className="text-stone-600">
                          {featuredPost.dek}
                        </Text>
                      )}
                      <Stack direction="row" gap="sm" align="center" className="mt-8 pt-lg border-t border-stone-100">
                        {featuredPost.author && (
                          <Text size="sm" weight="medium" className="text-stone-800">
                            {featuredPost.author.name}
                          </Text>
                        )}
                        {featuredPost.readTimeMinutes && (
                          <Text size="sm" className="text-stone-500">
                            · {featuredPost.readTimeMinutes} min read
                          </Text>
                        )}
                      </Stack>
                    </Stack>
                  </Grid>
                </Surface>
              </Link>
            )}
          </Stack>
        </Container>
      </Surface>
      {/* Main Layout: Recent Posts/Content + Sidebar */}
      <Surface pad="2xl" variant="muted">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-2xl">

            {/* Left Column: Main Content */}
            <div className="flex-1 min-w-0 flex flex-col gap-2xl">

              {/* Latest Articles */}
              <Stack direction="column" gap="xl">
                <Stack direction="column" gap="sm" align="center" className="text-center max-w-[48rem] mx-auto mb-xl">
                  <Text size="sm" color="primary" weight="bold" className="uppercase tracking-widest opacity-70">
                    The Journal
                  </Text>
                  <Heading level={2} size="xl" weight="bold">
                    Latest Insights & Stories.
                  </Heading>
                </Stack>

                {recentPosts.length > 0 ? (
                  <Grid columns="4" gap="lg">
                    {recentPosts.map((p) => (
                      <Link
                        key={p.databaseId}
                        href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                        className="group block"
                      >
                        <Surface variant="default" radius="md" border className="h-full overflow-hidden hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                          <Stack direction="column" gap="md">
                            {p.heroImage?.sourceUrl ? (
                              <div className="aspect-[4/5] relative w-full overflow-hidden bg-surface-muted">
                                <Image
                                  src={p.heroImage.sourceUrl}
                                  alt={p.heroImage.altText || p.title}
                                  fill
                                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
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
                                weight="bold"
                                className="uppercase tracking-widest opacity-70"
                              >
                                {p.kindSlug === "guide" ? "Guide" : "Story"}
                                {p.readTimeMinutes ? ` · ${p.readTimeMinutes} min` : ""}
                              </Text>
                              <Heading level={3} size="xs" weight="bold" className="line-clamp-2 group-hover:text-primary transition-colors">
                                {p.title}
                              </Heading>
                              {p.dek && (
                                <Text size="xs" color="muted" className="line-clamp-2 leading-relaxed">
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

              {/* Services Grid Section */}
              {services.length > 0 && (
                <Stack direction="column" gap="2xl" className="py-xl">
                  <Stack direction="column" gap="sm" align="center" className="text-center max-w-[48rem] mx-auto">
                    <Text size="sm" color="primary" weight="bold" className="uppercase tracking-widest opacity-70">
                      Our Services
                    </Text>
                    <Heading level={2} size="xl" weight="bold" className="text-stone-900">
                      Our Medical Care Offerings.
                    </Heading>
                    <Text size="md" className="text-stone-600 leading-relaxed max-w-[40rem]">
                      Health services for you refer to a comprehensive range of medical and healthcare services available to address your individual health needs.
                    </Text>
                  </Stack>

                  <Grid columns="4" gap="lg">
                    {services.map((s) => (
                      <Surface key={s.databaseId} pad="xl" variant="default" radius="lg" border className="h-full hover:border-primary transition-all duration-300 group hover:shadow-2xl text-center">
                        <Stack direction="column" gap="lg" align="center">
                          {s.icon && (
                            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500 shadow-inner">
                              <Icon name={s.icon} size="lg" color="primary" className="group-hover:text-white transition-colors" />
                            </div>
                          )}
                          <Stack direction="column" gap="sm">
                            <Heading level={3} size="sm" weight="bold" className="text-stone-900">
                              {s.title}
                            </Heading>
                            {s.summary && (
                              <Text size="sm" className="leading-relaxed text-stone-600">
                                {s.summary}
                              </Text>
                            )}
                          </Stack>
                        </Stack>
                      </Surface>
                    ))}
                  </Grid>
                </Stack>
              )}
            </div>
          </div>
        </Container>
      </Surface>

      {/* Compassionate Companion Care Section */}
      <Surface pad="2xl" variant="default">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-2xl items-center">
            <div className="w-full lg:w-1/2 flex-shrink-0">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/veteran-companion-care.webp"
                  alt="Caregiver providing compassionate companion care to a veteran at home"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <Stack direction="column" gap="lg" className="py-xl">
                <Text size="sm" color="primary" weight="bold" className="uppercase tracking-[0.2em] opacity-70">
                  Dedicated Support
                </Text>
                <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight">
                  Compassionate Companion Care, Built Around You
                </Heading>
                <Text size="md" className="text-stone-600 leading-relaxed">
                  Every veteran deserves a care partner who truly understands their unique journey. Our companion caregivers are specially trained to provide more than physical assistance — they offer genuine connection, respectful conversation, and the kind of steady presence that makes each day feel a little brighter. From sharing a morning coffee to accompanying you on walks, our caregivers integrate seamlessly into your daily routine.
                </Text>
                <Stack direction="column" gap="sm" className="pt-md border-t border-stone-100">
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="UserCheck" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      Veteran-trained caregivers matched to your preferences
                    </Text>
                  </Stack>
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="Clock" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      Flexible scheduling that adapts to your lifestyle
                    </Text>
                  </Stack>
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="Shield" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      Dignity-first approach rooted in respect for service
                    </Text>
                  </Stack>
                </Stack>
              </Stack>
            </div>
          </div>
        </Container>
      </Surface>

      {/* Honoring Family Legacy Section */}
      <Surface pad="2xl" variant="muted">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row-reverse gap-2xl items-center">
            <div className="w-full lg:w-1/2 flex-shrink-0">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/veteran-family-legacy.webp"
                  alt="A veteran sharing old photographs and memories with family at home"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <Stack direction="column" gap="lg" className="py-xl">
                <Text size="sm" color="primary" weight="bold" className="uppercase tracking-[0.2em] opacity-70">
                  Strength in Family
                </Text>
                <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight">
                  Honoring Legacy Through Family Connection
                </Heading>
                <Text size="md" className="text-stone-600 leading-relaxed">
                  A veteran's story is woven into the fabric of their family. We believe that supporting a veteran means embracing the entire family circle — helping preserve cherished memories, maintaining meaningful traditions, and creating new moments of joy together. Our care philosophy encourages family involvement at every step, ensuring that the bond between generations only grows stronger with time.
                </Text>
                <Stack direction="column" gap="sm" className="pt-md border-t border-stone-100">
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="Users" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      Family-inclusive care plans designed together
                    </Text>
                  </Stack>
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="BookOpen" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      Memory preservation and storytelling activities
                    </Text>
                  </Stack>
                  <Stack direction="row" gap="sm" align="center">
                    <Icon name="Home" size="sm" className="text-primary" />
                    <Text size="sm" weight="medium" className="text-stone-700">
                      In-home support that strengthens multi-generational bonds
                    </Text>
                  </Stack>
                </Stack>
              </Stack>
            </div>
          </div>
        </Container>
      </Surface>

      {/* Locations Section */}
      {!location && locations.length > 0 && (
        <Surface id="locations" pad="2xl" variant="default" className="bg-[#FFF9F5]">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="xl" align="center">
              <div className="text-center space-y-4 mb-8">
                <Heading level={2} size="xl" weight="bold" className="flex items-center justify-center gap-md">
                  <Icon name="MapPin" size="lg" className="text-[#A85434]" />
                  Find Support Near You
                </Heading>
                <Text size="md" className="text-stone-600">
                  We're here to help veterans and their families at {locations.length} locations nationwide
                </Text>
              </div>

              <Surface
                variant="default"
                radius="lg"
                border
                className="w-full p-2 bg-white/50 backdrop-blur-sm shadow-xl"
              >
                <div className="p-8">
                  <Grid columns="4" gap="lg">
                    {locations.map((l) => {
                      const cityName = l.addressLocality || l.city.split(",")[0];
                      const stateName = l.state || l.addressRegion || "";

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
                                <Text size="xs" weight="bold" className="text-[#A85434] uppercase tracking-wider">
                                  {stateName}
                                </Text>
                              </Stack>
                              <Icon name="MapPin" size="sm" color="muted" className="opacity-40 group-hover:text-primary group-hover:opacity-100 transition-all" />
                            </Stack>

                            <div className="space-y-1">
                              <Text size="sm" className="leading-snug text-stone-600">
                                {l.streetAddress}
                              </Text>
                              <Text size="sm" className="text-stone-600">
                                {cityName}, {stateName} {l.postalCode}
                              </Text>
                            </div>

                            {l.phone && (
                              <a
                                href={`tel:${l.phone.replace(/[^+0-9]/g, "")}`}
                                className="flex items-center gap-2 text-[#A85434] hover:opacity-80 transition-opacity font-medium mt-2"
                              >
                                <Icon name="Phone" size="sm" />
                                <Text size="md" weight="bold" className="text-[#A85434]">{l.phone}</Text>
                              </a>
                            )}

                            <div className="mt-auto pt-4 border-t border-border/50">
                              <Link
                                href={`https://${l.slug}.${brand.domain}/`}
                                className="flex items-center gap-2 text-sm font-bold text-[#A85434] hover:gap-3 transition-all"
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

      {/* FAQs */}
      {faqs.length > 0 && (
        <Surface variant="default" pad="2xl">
          <Container size="lg" padX="lg">
            <div className="max-w-[48rem] mx-auto w-full">
              <Stack direction="column" gap="xl">
                <Heading level={2} size="lg" weight="bold" align="center" className="border-b pb-md border-[var(--border)]">
                  Frequently asked questions
                </Heading>
                <Stack direction="column" gap="md">
                  {faqs.map((faq) => (
                    <Surface
                      key={faq.databaseId}
                      variant="muted"
                      radius="md"
                      border
                      className="group overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-md"
                    >
                      <details name="veterans-faq" className="group/details">
                        <summary className="cursor-pointer list-none p-lg">
                          <Stack direction="row" justify="between" align="center" gap="md">
                            <Text size="md" weight="bold">
                              {faq.question}
                            </Text>
                            <span className="text-primary text-body-lg flex-shrink-0 transition-transform group-open/details:rotate-45">
                              +
                            </span>
                          </Stack>
                        </summary>
                        <div className="px-lg pb-lg">
                          <Text size="md" className="text-stone-600 leading-relaxed">
                            {faq.answer}
                          </Text>
                        </div>
                      </details>
                    </Surface>
                  ))}
                </Stack>
              </Stack>
            </div>
          </Container>
        </Surface>
      )}
    </main>
  );
}

