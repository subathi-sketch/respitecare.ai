import Link from "next/link";
import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon, Image } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getTestimonialsForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getLocationsForBrand } from "@/lib/wp/location-loader";

export async function SensiMemphisCareVirginiabeachLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  const [services, testimonials, faqs, posts, locations] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getLocationsForBrand(brand.databaseId),
  ]);

  const cityLabel = "Virginiabeach";
  const headline = `Personalized care in ${cityLabel} for the ones you love`;
  const sub = `Our ${cityLabel} team provides more than just a service—we provide peace of mind. Discover local resources, expert caregivers, and a community of support.`;

  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides].filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);
  const recentPosts = allFeatured.length > 0 ? allFeatured.slice(0, 6) : [];

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? "news";

  return (
    <main>
      <Surface pad="2xl" variant="default">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="md" align="center" className="max-w-[48rem] mx-auto text-center border-b pb-xl border-border">
              <Text size="sm" color="primary" weight="medium" className="uppercase tracking-widest">Insights for ${cityLabel} families</Text>
              <Heading level={1} size="display" weight="bold">{headline}</Heading>
              <Text size="lg" className="text-slate-600">{sub}</Text>
              <Stack direction="row" gap="md" wrap className="mt-sm justify-center">
                <Button variant="solid" size="md" href={`/${getAlias("guide")}`}>Browse our guides</Button>
                {brand.contactPhone && (
                  <Button variant="outline" size="md" href={`tel:${(location?.phone || brand.contactPhone).replace(/[^\+0-9]/g, "")}`}>Call {location?.phone || brand.contactPhone}</Button>
                )}
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="md" padX="lg">
          <Heading level={2} size="lg" weight="bold" align="center">Why Families in ${cityLabel} Choose Sensi Memphis Care</Heading>
          <Text size="md" className="text-slate-600 text-center mt-md">
            At Sensi Memphis Care, we understand that choosing care for a loved one is one of the most important decisions a family in ${cityLabel} can make. 
            That is why we focus on matching your family with local caregivers who share our commitment to dignity, safety, and joy.
          </Text>
        </Container>
      </Surface>

      <Surface pad="2xl" variant="muted">
        <Container size="lg" padX="lg">
          <div className="flex flex-col lg:flex-row gap-2xl">
            <div className="flex-1 min-w-0 flex flex-col gap-2xl">
              <Stack direction="column" gap="xl">
                <Heading level={2} size="lg" weight="bold" className="border-b pb-md border-border">Latest from the journal</Heading>
                {recentPosts.length > 0 ? (
                  <Grid columns="2" gap="lg">
                    {recentPosts.map((p) => (
                      <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block h-full">
                        <Surface variant="default" radius="md" border className="h-full overflow-hidden hover:shadow-md transition-all duration-300">
                          <Stack direction="column" gap="none" className="h-full">
                            {p.heroImage?.sourceUrl ? (
                              <div className="aspect-[16/10] overflow-hidden">
                                <Image 
                                  src={p.heroImage.sourceUrl} 
                                  alt={p.title} 
                                  fill
                                  sizes="(max-width: 768px) 100vw, 400px"
                                  className="object-cover transition-transform duration-500 group-hover:scale-105" 
                                />
                              </div>
                            ) : (
                              <div className="aspect-[16/10] bg-surface-muted flex items-center justify-center">
                                <Icon name="Image" size="md" className="text-slate-600" />
                              </div>
                            )}
                            <Stack direction="column" gap="sm" className="p-lg flex-1">
                              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">{p.kindSlug === "guide" ? "Guide" : "Story"}</Text>
                              <Heading level={3} size="sm" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2">{p.title}</Heading>
                              {p.dek && <Text size="sm" className="text-slate-600 line-clamp-2">{p.dek}</Text>}
                              
                              <div className="mt-auto pt-sm">
                                <Text size="xs" weight="medium">{p.author?.name || "Sensi Memphis Care"}</Text>
                              </div>
                            </Stack>
                          </Stack>
                        </Surface>
                      </Link>
                    ))}
                  </Grid>
                ) : (
                  <Text className="text-slate-600">More resources specifically for ${cityLabel} are on the way.</Text>
                )}
              </Stack>
              
              {testimonials.length > 0 && (
                <Stack direction="column" gap="xl">
                  <Heading level={2} size="lg" weight="bold" className="border-b pb-md border-border">What caregivers tell us</Heading>
                  <Grid columns={testimonials.length >= 2 ? "2" : "1"} gap="lg">
                    {testimonials.map((t) => (
                      <Surface key={t.databaseId} variant="default" pad="lg" radius="md" border className="h-full">
                        <Stack direction="column" gap="md" className="h-full">
                          <Text size="md" className="italic text-slate-600">{"\"" + t.quote + "\""}</Text>
                          <Stack direction="column" gap="none" className="mt-auto pt-md">
                            <Text size="sm" weight="bold">{t.authorName}</Text>
                            {t.authorRole && <Text size="xs" className="text-slate-600">{t.authorRole}</Text>}
                            {t.city && <Text size="xs" color="primary" weight="medium" className="mt-1">{t.city}</Text>}
                          </Stack>
                        </Stack>
                      </Surface>
                    ))}
                  </Grid>
                </Stack>
              )}
            </div>
            
            <aside className="w-full lg:w-[24rem] flex-shrink-0">
              <Stack direction="column" gap="xl" className="lg:sticky lg:top-lg">
                {services.length > 0 && (
                  <Stack direction="column" gap="md">
                    <Heading level={3} size="xs" weight="bold" className="uppercase tracking-widest text-slate-600">Ways we can help</Heading>
                    <Stack direction="column" gap="sm">
                      {services.map((s) => (
                        <Surface key={s.databaseId} pad="md" variant="default" radius="md" border className="hover:border-primary transition-colors">
                          <Stack direction="row" gap="md" align="center">
                            {s.icon && <Icon name={s.icon} size="md" color="primary" className="flex-shrink-0" />}
                            <Stack direction="column" gap="none">
                              <Text size="sm" weight="bold">{s.title}</Text>
                              {s.summary && <Text size="xs" className="text-slate-600 line-clamp-2">{s.summary}</Text>}
                            </Stack>
                          </Stack>
                        </Surface>
                      ))}
                    </Stack>
                  </Stack>
                )}
                
                <Surface variant="default" pad="lg" radius="md" border className="bg-primary/5 border-primary/20">
                  <Stack direction="column" gap="md">
                    <Heading level={3} size="sm" weight="bold">Need urgent help?</Heading>
                    <Text size="sm" className="text-slate-600">Our ${cityLabel} coordination team is available to discuss your family's needs and find the right fit.</Text>
                    <Button variant="solid" size="sm" className="w-full" href="/contact">Contact us today</Button>
                  </Stack>
                </Surface>
              </Stack>
            </aside>
          </div>
        </Container>
      </Surface>

      {faqs.length > 0 && (
        <Surface variant="default" pad="2xl" className="border-t border-border">
          <Container size="lg" padX="lg">
            <div className="max-w-[48rem] mx-auto w-full">
              <Stack direction="column" gap="xl">
                <Heading level={2} size="lg" weight="bold" align="center" className="border-b pb-md border-border">Frequently asked questions</Heading>
                <Stack direction="column" gap="sm">
                  {faqs.map((faq) => (
                    <Surface key={faq.databaseId} variant="default" radius="md" border className="overflow-hidden">
                      <details className="group">
                        <summary className="cursor-pointer list-none flex items-center justify-between p-lg gap-md hover:bg-surface-muted transition-colors">
                          <Text size="md" weight="bold">{faq.question}</Text>
                          <span className="text-primary font-light text-2xl flex-shrink-0 transition-transform group-open:rotate-45 leading-none">+</span>
                        </summary>
                        <div className="px-lg pb-lg border-t border-border pt-lg bg-surface-muted/30">
                          <Text size="md" className="text-slate-600 leading-relaxed">{faq.answer}</Text>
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