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
  Image,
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
  title: "Sensi Memphis Care | Smart In-Home Respite & Compassionate Support",
  description: "Locally rooted in Memphis, Sensi Memphis Care blends modern smart-home technology with compassionate caregivers to give family caregivers the rest they deserve.",
};

export async function SensiMemphisCareHome({ brand, location }: BrandTemplateProps) {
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
    canonicalAliasForKind(brand, kindSlug) ?? "news";

  return (
    <main>
      {/* Blog Hero Section */}
      <Surface pad="2xl" variant="default">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="md" align="center" className="max-w-[48rem] mx-auto text-center border-b pb-xl border-[var(--border)]">
              {cityLabel && (
                <Text
                  size="sm"
                  color="primary"
                  weight="medium"
                  className="uppercase tracking-widest"
                >
                  Insights for {cityLabel} families
                </Text>
              )}
              <Heading level={1} size="display" weight="bold">
                {headline}
              </Heading>
              <Text size="lg" color="muted">
                {sub}
              </Text>
              <Stack direction="row" gap="md" wrap className="mt-sm justify-center">
                <Button variant="solid" size="md" href={`/${getAlias("story")}`}>
                  Read caregiver stories
                </Button>
                {brand.contactPhone && (
                  <Button variant="outline" size="md" href={`tel:${(location?.phone || brand.contactPhone).replace(/[^+0-9]/g, "")}`}>
                    Call {location?.phone || brand.contactPhone}
                  </Button>
                )}
              </Stack>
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
                          priority
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                          className="object-cover object-center"
                        />
                      ) : (
                        <div className="absolute inset-0 w-full h-full bg-[var(--surface-muted)] flex items-center justify-center">
                          <Icon name="Image" size="lg" className="text-slate-600" />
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
                        <Text size="md" color="muted">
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
                <Heading level={2} size="lg" weight="bold" className="border-b pb-md border-[var(--border)]">
                  From the journal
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
                                <Image
                                  src={p.heroImage.sourceUrl}
                                  alt={p.heroImage.altText || p.title}
                                  fill
                                  sizes="(max-width: 768px) 50vw, 400px"
                                  className="object-cover transition-transform group-hover:scale-105"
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

              {/* Testimonials */}
              {testimonials.length > 0 && (
                <Stack direction="column" gap="xl">
                  <Heading level={2} size="lg" weight="bold" className="border-b pb-md border-[var(--border)]">
                    What caregivers tell us
                  </Heading>
                  <Grid columns={testimonials.length >= 2 ? "2" : "1"} gap="md">
                    {testimonials.map((t) => (
                      <Surface key={t.databaseId} variant="default" pad="lg" radius="md" border className="h-full">
                        <Stack direction="column" gap="md">
                          <Text size="md" className="italic text-slate-600">
                            "{t.quote}"
                          </Text>
                          <Stack direction="column" gap="xs" className="mt-auto pt-md">
                            <Text size="sm" weight="bold">{t.authorName}</Text>
                            {t.authorRole && <Text size="xs" color="muted">{t.authorRole}</Text>}
                            {t.city && <Text size="xs" color="primary" weight="medium">{t.city}</Text>}
                          </Stack>
                        </Stack>
                      </Surface>
                    ))}
                  </Grid>
                </Stack>
              )}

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
                    <Text size="sm" color="muted">
                      We match the kind of break that actually fits your week. From a few hours of in-home support to overnight stays, we're here to give family caregivers a real rest.
                    </Text>
                    <Link href="/about" className="text-sm font-medium text-[var(--primary)] hover:underline">
                      Read about our mission at {brand.displayName} &rarr;
                    </Link>
                  </Stack>
                </Surface>

                {/* Services Widget */}
                {services.length > 0 && (
                  <Stack direction="column" gap="md">
                    <Heading level={3} size="sm" weight="bold" className="uppercase tracking-wider text-slate-600">
                      Ways we can help
                    </Heading>
                    <Stack direction="column" gap="sm">
                      {services.map((s) => (
                        <Surface key={s.databaseId} pad="md" variant="default" radius="md" border>
                          <Stack direction="row" gap="md" align="center">
                            {s.icon && <Icon name={s.icon} size="md" color="primary" />}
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
                    <Heading level={3} size="md" weight="bold" color="inverse">
                      Need a real break?
                    </Heading>
                    <Text size="sm" color="inverse" className="opacity-90">
                      Connect with a local provider that understands your loved one's schedule and the kind of help that would actually move the needle.
                    </Text>
                    <Button variant="solid" size="md" href="/about" className="w-full justify-center bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-muted)]">
                      Learn how we support {brand.displayName}
                    </Button>
                  </Stack>
                </Surface>

              </Stack>
            </aside>
          </div>
        </Container>
      </Surface>



      {/* Locations Section */}
      {!location && locations.length > 0 && (
        <Surface id="locations" pad="2xl" variant="default" className="bg-[#FFF9F5]">
          <Container size="lg" padX="lg">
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
                className="w-full max-w-[1000px] p-2 bg-white/50 backdrop-blur-sm shadow-xl"
              >
                <div className="p-8">
                  <Grid columns="3" gap="lg">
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
                                <Text size="xs" weight="bold" className="text-[#B45F3E] uppercase tracking-wider">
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
                                className="flex items-center gap-2 text-[#B45F3E] hover:opacity-80 transition-opacity font-medium mt-2"
                              >
                                <Icon name="Phone" size="sm" />
                                <Text size="md" weight="bold" className="text-[#B45F3E]">{l.phone}</Text>
                              </a>
                            )}

                            <div className="mt-auto pt-4 border-t border-border/50">
                              <Link
                                href={`https://${l.slug}.${brand.domain}/`}
                                className="flex items-center gap-2 text-sm font-bold text-[#B45F3E] hover:gap-3 transition-all"
                              >
                                View resources for {cityName} <span className="text-lg">→</span>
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
                <Stack direction="column" gap="sm">
                  {faqs.map((faq) => (
                    <Surface key={faq.databaseId} variant="muted" radius="md" border className="overflow-hidden">
                      <details className="group">
                        <summary className="cursor-pointer list-none flex items-center justify-between p-lg gap-md">
                          <Text size="md" weight="bold">
                            {faq.question}
                          </Text>
                          <span className="text-primary text-body-lg flex-shrink-0 transition-transform group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <div className="px-lg pb-lg">
                          <Text size="md" color="muted">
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

