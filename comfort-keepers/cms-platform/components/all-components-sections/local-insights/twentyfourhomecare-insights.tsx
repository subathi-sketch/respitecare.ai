import Link from "next/link";
import { Container, Surface, Stack, Grid, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareInsights({
  posts,
  data,
}: {
  posts: any[];
  data: LocationData;
}) {
  const cityLabel = data.cityLabel;

  // Filter posts to get a good mix
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);

  const recentPosts = allFeatured.length > 1 ? allFeatured.slice(0, 6) : allFeatured;
  const getAlias = (kindSlug: string | null) => kindSlug === "story" ? "caregivers" : "handbooks";

  return (
    <section id="journal" className="py-12 md:py-16 lg:py-24 bg-[#FCFCFD]">
      <Container size="lg" padX="lg">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 border-b border-gray-100 pb-10 mb-12">
          <div className="max-w-[42rem] space-y-4">
            <Text size="xs" weight="bold" className="uppercase tracking-[0.3em] text-primary">{data.insights?.kicker}</Text>
            <h2 className="font-display font-black text-4xl md:text-6xl text-gray-900 tracking-tight">
              {data.insights?.title}
            </h2>
          </div>
          <Link
            href={data.insights?.linkHref || "/caregivers"}
            className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest text-gray-900 hover:text-primary transition-colors"
          >
            {data.insights?.linkText || "View All Resources"} <Icon name="ArrowRight" size="sm" />
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <Grid columns="2" gap="xl">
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
                        <Image
                          src={p.heroImage.sourceUrl}
                          alt={p.title}
                          fill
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
                      </Stack>
                      <Heading level={3} size="sm" weight="bold" className="text-gray-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                        {p.title}
                      </Heading>
                      <div className="mt-auto pt-6 flex items-center gap-2 text-gray-900 font-bold group-hover:gap-4 transition-all text-[10px] uppercase tracking-widest">
                        {data.insights?.readMoreText || "Continue Reading"} <Icon name="ArrowRight" size="sm" />
                      </div>
                    </Stack>
                  </Stack>
                </Surface>
              </Link>
            ))}
          </Grid>
        ) : (
          <Text color="muted">{data.insights?.emptyText}</Text>
        )}
      </Container>
    </section>
  );
}
