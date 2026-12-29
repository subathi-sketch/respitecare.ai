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
  title: "Comfort Care | Specialized Palliative & In-Home Support",
  description: "Comfort care (palliative care) focuses on relieving pain and symptoms of serious illness. We work to improve quality of life for patients and families.",
};

export async function ComfortCareHome({ brand, location }: BrandTemplateProps) {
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
  const headline = "Comfort Care Help for Patients and Families";
  const sub = cityLabel
    ? `Learn about comfort care. Get pain relief. Make good choices about end-of-life care. Find help in $${cityLabel}.`
    : "Learn about comfort care. Get pain relief. Make good choices about end-of-life care. Find help in Ohio, Maryland, and Virginia.";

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
    <main>
      {/* Blog Hero Section */}
      <Surface pad="none" variant="default" className="relative overflow-hidden min-h-[500px] flex items-center">
        <BrandImage
          src="/images/comfortcare/what-is-in-home-care.webp"
          alt="A caregiver and an older man preparing a fresh meal together in a home kitchen"
          priority
          sizes="100vw"
          className="z-0"
        />
        <div className="absolute inset-0 z-10 bg-black/60" />
        <Container size="lg" padX="lg" className="relative z-20 py-20 md:py-32">
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="lg" align="start" className="max-w-[36rem] lg:max-w-[50%] text-left">
              <Heading level={1} size="display" weight="bold" color="inverse" className="leading-[1.1] tracking-tight">
                {headline}
              </Heading>
              <Text size="lg" color="inverse" className="max-w-[34rem] leading-relaxed opacity-90">
                {sub}
              </Text>
              <Button
                size="lg"
                href="#how-we-help"
                className="mt-4 rounded-full font-bold px-8 shadow-lg hover:shadow-xl transition-all"
                style={{
                  backgroundColor: "#E2E8F0",
                  color: "#1E293B",
                  border: "none",
                }}
              >
                How We Help
              </Button>
            </Stack>

            {/* Featured Post (if available) */}
            {featuredPost && (
              <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`} className="block group mt-12">
                <Surface variant="default" radius="lg" border className="overflow-hidden shadow-2xl shadow-black/5 hover:shadow-black/10 transition-all hover:scale-[1.005]">
                  <div className="grid grid-cols-12 w-full min-h-[30rem]">
                    <div className="col-span-12 lg:col-span-7 relative overflow-hidden min-h-[20rem]">
                      {featuredPost.heroImage?.sourceUrl ? (
                        <BrandImage
                          src={featuredPost.heroImage.sourceUrl}
                          alt={featuredPost.heroImage.altText || featuredPost.title}
                          sizes="(max-width: 1023px) 100vw, 58vw"
                          className="transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 w-full h-full bg-[var(--surface-muted)] flex items-center justify-center">
                          <Icon name="Image" size="lg" color="muted" />
                        </div>
                      )}
                      <div className="absolute top-6 left-6">
                        <div className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-lg shadow-sm border border-black/5">
                          <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">
                            {featuredPost.kindSlug === "guide" ? "Handpicked Guide" : "Caregiver Spotlight"}
                          </Text>
                        </div>
                      </div>
                    </div>
                    <Stack direction="column" gap="lg" className="col-span-12 lg:col-span-5 p-6 md:p-12 lg:p-2xl justify-center bg-white">
                      <Heading level={2} size="xl" weight="bold" className="group-hover:text-[var(--primary)] transition-colors leading-tight">
                        {featuredPost.title}
                      </Heading>
                      {featuredPost.dek && (
                        <Text size="md" color="muted" className="leading-relaxed">
                          {featuredPost.dek}
                        </Text>
                      )}
                      <div className="mt-auto pt-lg border-t border-border/50 flex items-center justify-between">
                        <Stack direction="row" gap="sm" align="center">
                          {featuredPost.author && (
                            <Text size="sm" color="text" weight="bold">
                              {featuredPost.author.name}
                            </Text>
                          )}
                          {featuredPost.readTimeMinutes && (
                            <Text size="sm" color="muted">
                              · {featuredPost.readTimeMinutes} min read
                            </Text>
                          )}
                        </Stack>
                        <span className="text-primary font-bold group-hover:translate-x-2 transition-transform text-xl">&rarr;</span>
                      </div>
                    </Stack>
                  </div>
                </Surface>
              </Link>
            )}
          </Stack>
        </Container>
      </Surface>

      {/* Main Layout: Recent Posts/Content */}
      <Surface pad="2xl" variant="muted" className="bg-[var(--color-surface-muted)]">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="2xl" align="center">
            <div className="text-center space-y-4">
              <Heading level={2} size="display" weight="bold" className="tracking-tight">
                Our Blog
              </Heading>
              <div className="w-20 h-[2px] bg-primary/20 mx-auto"></div>
            </div>

            {recentPosts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch w-full max-w-none mx-auto">
                {recentPosts.slice(0, 4).map((p) => {
                  return (
                    <Link
                      key={p.databaseId}
                      href={`/${getAlias(p.kindSlug)}/${p.slug}`}
                      className="group block transition-all duration-500"
                    >
                      <div className="h-full flex flex-col items-center text-center p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.1)]">
                        {p.heroImage?.sourceUrl ? (
                          <div className="aspect-square relative w-full overflow-hidden mb-8 shadow-sm">
                            <BrandImage
                              src={p.heroImage.sourceUrl}
                              alt={p.heroImage.altText || p.title}
                              sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 25vw"
                              className="grayscale group-hover:grayscale-0 transition-all duration-1000"
                            />
                          </div>
                        ) : (
                          <div className="aspect-square bg-white flex items-center justify-center mb-8 w-full shadow-sm">
                            <Icon name="Image" size="lg" color="muted" />
                          </div>
                        )}

                        <Heading level={3} size="md" weight="bold" className="mb-4 leading-snug tracking-tight">
                          {p.title}
                        </Heading>

                        {p.dek && (
                          <Text size="sm" color="muted" className="mb-6 line-clamp-2 max-w-[280px] mx-auto leading-relaxed opacity-80">
                            {p.dek}
                          </Text>
                        )}

                        <div className="mt-auto bg-primary text-primary-fg px-8 py-2.5 text-[9px] font-bold uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-sm">
                          Read More
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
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
        </Container>
      </Surface>

      {/* Support & Resources Section (Moved from Sidebar) */}
      <Surface id="how-we-help" variant="default" className="border-y border-border/50 bg-white py-12 md:py-24">
        <Container size="lg" padX="lg">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {/* About Widget */}
            <Surface pad="xl" variant="default" radius="lg" border className="h-full shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300">
              <Stack direction="column" gap="md">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-1">
                  <Icon name="Info" size="sm" color="primary" />
                </div>
                <Heading level={3} size="md" weight="bold" className="tracking-tight">
                  About Comfort Care
                </Heading>
                <Text size="sm" color="muted" className="leading-relaxed">
                  Comfort care (palliative care) is specialized medical care focused on relieving pain and symptoms of serious illness. We work to improve quality of life for both patients and their families through holistic support.
                </Text>
                <Link href="/about" className="text-sm font-bold text-primary hover:gap-2 flex items-center gap-1 transition-all mt-auto pt-4">
                  Learn about our approach <span>&rarr;</span>
                </Link>
              </Stack>
            </Surface>

            {/* Services Widget */}
            <div className="h-full">
              {services.length > 0 && (
                <Stack direction="column" gap="md" className="h-full">
                  <Surface pad="xl" variant="default" radius="lg" border className="h-full shadow-lg shadow-black/5">
                    <Stack direction="column" gap="md">
                      <Heading level={3} size="sm" weight="bold" className="uppercase tracking-wider text-primary/80">
                        Ways we can help
                      </Heading>
                      <div className="space-y-3">
                        {services.slice(0, 4).map((s) => (
                          <div key={s.databaseId} className="flex items-center gap-3 p-2 rounded-md hover:bg-primary/5 transition-colors group/item">
                            <div className="w-8 h-8 rounded bg-white shadow-sm flex items-center justify-center border border-border/50 group-hover/item:border-primary/30 shrink-0">
                              <Icon name={resolveServiceIcon(s.title, s.icon) as any} size="lg" color="primary" />
                            </div>
                            <Text size="xs" weight="bold" className="group-hover/item:text-primary transition-colors">
                              {s.title}
                            </Text>
                          </div>
                        ))}
                      </div>
                    </Stack>
                  </Surface>
                </Stack>
              )}
            </div>

            {/* CTA Widget */}
            <Surface pad="xl" variant="primary" radius="lg" className="h-full shadow-xl shadow-primary/20 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
              <Stack direction="column" gap="md" className="relative z-10 h-full">
                <Heading level={3} size="md" weight="bold" color="inverse" className="tracking-tight">
                  Support for Caregivers
                </Heading>
                <Text size="sm" color="inverse" className="opacity-90 leading-relaxed">
                  We recognize that families need support too. From respite care coordination to education and emotional support, we're here to help you find the rest and help you actually need.
                </Text>
                <Button variant="solid" size="md" href="/about" className="w-full justify-center bg-white text-primary hover:bg-surface-muted rounded-full font-bold shadow-lg mt-auto">
                  How we can help
                </Button>
              </Stack>
            </Surface>
          </div>
        </Container>
      </Surface>



      {/* Locations Section */}
      {!location && locations.length > 0 && (
        <Surface id="locations" variant="default" className="bg-[#FFF9F5] py-12 md:py-24">
          <Container className="max-w-none px-6 md:px-xl">
            <Stack direction="column" gap="xl" align="center">
              <div className="text-center space-y-4 mb-8">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#F5E6D3] flex items-center justify-center mb-6">
                  <Icon name="MapPin" size="lg" className="text-[#B45F3E]" />
                </div>
                <Heading level={2} size="xl" weight="bold">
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
                className="w-full p-2 bg-white/50 backdrop-blur-sm shadow-xl"
              >
                <div className="p-8">
                  <Grid columns="4" gap="lg" className="sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {locations.map((l) => {
                      const cityName = l.addressLocality || l.city.split(",")[0];
                      const stateName = l.state || l.addressRegion || "";

                      return (
                        <Surface
                          key={l.databaseId}
                          variant="default"
                          radius="lg"
                          border
                          className="hover:border-primary/50 hover:shadow-xl transition-all duration-500 group/loc bg-white/40 backdrop-blur-sm"
                        >
                          <Stack direction="column" gap="md" className="p-6 md:p-8 h-full">
                            <Stack direction="row" justify="between" align="start">
                              <Stack direction="column" gap="xs">
                                <Heading level={3} size="md" weight="bold" className="tracking-tight">
                                  {cityName}
                                </Heading>
                                <div className="inline-flex items-center px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest w-fit">
                                  {stateName}
                                </div>
                              </Stack>
                              <div className="w-10 h-10 rounded-full bg-surface-muted flex items-center justify-center group-hover/loc:bg-primary/10 transition-colors shrink-0">
                                <Icon name="MapPin" size="sm" color="muted" className="group-hover/loc:text-primary transition-colors" />
                              </div>
                            </Stack>

                            <div className="space-y-1 pt-2">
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
                                className="flex items-center gap-3 text-text hover:text-primary transition-colors font-bold mt-4 p-3 rounded-lg bg-surface-muted/50 group-hover/loc:bg-white shadow-sm border border-transparent group-hover/loc:border-border/50"
                              >
                                <Icon name="Phone" size="sm" className="text-primary shrink-0" />
                                <Text size="md" weight="bold" className="truncate">{l.phone}</Text>
                              </a>
                            )}

                            <div className="mt-auto pt-6 border-t border-border/50">
                              <Link
                                href={`https://${l.slug}.${brand.domain}/`}
                                className="flex items-center justify-between group/link"
                              >
                                <span className="text-sm font-bold text-primary tracking-tight">View Local Resources</span>
                                <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-lg group-hover/link:translate-x-1 transition-transform shadow-md shadow-primary/20">→</span>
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
        <Surface variant="default" className="py-12 md:py-24 lg:py-32">
          <Container size="lg" padX="lg">
            <Stack direction="column" gap="lg" align="center" className="text-center mb-20">
              <Heading level={2} size="display" weight="bold" className="leading-tight">
                Frequently Asked Questions
              </Heading>
              <Text size="md" color="muted" className="max-w-[42rem] mx-auto">
                Find answers to common questions about our personalized in-home care services and how we support family caregivers.
              </Text>
            </Stack>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
              {/* Left Column: Image Card */}
              <div className="lg:col-span-7 relative group lg:sticky lg:top-32 self-start">
                <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-2xl">
                  <BrandImage
                    src="/images/comfortcare/in-home-care-faqs.webp"
                    alt="Note cards listing common in-home care questions about safety, services and costs"
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                </div>
                {/* Decorative border element */}
                <div className="absolute -inset-4 border-2 border-primary/20 rounded-[2rem] -z-10 translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
              </div>

              {/* Right Column: FAQ List */}
              <Stack direction="column" gap="xl" className="lg:col-span-5">
                <div className="divide-y divide-border/50 border-t border-border/50">
                  {faqs.map((faq) => (
                    <details key={faq.databaseId} className="group py-6">
                      <summary className="cursor-pointer list-none flex items-center justify-between gap-md">
                        <Stack direction="row" gap="md" align="center">
                          <span className="text-primary font-bold text-lg group-open:rotate-90 transition-transform">
                            »
                          </span>
                          <Text size="md" weight="bold" className="group-hover:text-primary transition-colors">
                            {faq.question}
                          </Text>
                        </Stack>
                        <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-primary/30 transition-all group-open:bg-primary group-open:border-primary group-open:text-white">
                          <span className="text-xl leading-none transition-transform group-open:rotate-45">
                            +
                          </span>
                        </div>
                      </summary>
                      <div className="pt-6 pl-8">
                        <Text size="md" color="muted" className="leading-relaxed">
                          {faq.answer}
                        </Text>
                      </div>
                    </details>
                  ))}
                </div>
              </Stack>
            </div>
          </Container>
        </Surface>
      )}
    </main>
  );
}

