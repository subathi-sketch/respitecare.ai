import Link from "next/link";
import { Surface, Container, Stack, Grid, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function MemoryCareInsights({ 
  data, 
  posts 
}: { 
  data: LocationData; 
  posts: any[];
}) {
  // Trusted Memory Care aliases: handbooks (guide, canonical) + stories (story).
  const getAlias = (kindSlug: string | null) =>
    kindSlug === "story" ? "stories" : "handbooks";

  return (
    <Surface pad="2xl" variant="muted">
      <Container size="lg" padX="lg" className="px-6 md:px-0">
        <Stack direction="column" gap="xl">
          <div className="flex items-end justify-between border-b pb-6 border-border">
            <div className="space-y-2">
              <Text size="xs" weight="bold" className="uppercase tracking-[0.3em] text-primary">
                {data.insights.kicker}
              </Text>
              <Heading level={2} size="lg" weight="medium" className="!text-xl sm:!text-2xl lg:!text-4xl leading-tight">
                {data.insights.title}
              </Heading>
            </div>
          </div>

          {posts.length > 0 ? (
            <Grid columns="3" gap="lg">
              {posts.map((p) => (
                <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block">
                  <Surface variant="default" radius="md" border className="h-full overflow-hidden hover:opacity-95 transition-opacity bg-white">
                    <Stack direction="column" gap="md">
                      {p.heroImage?.sourceUrl ? (
                        <div className="aspect-[16/10] relative w-full overflow-hidden bg-surface-muted">
                          <Image 
                            fill 
                            src={p.heroImage.sourceUrl} 
                            alt={`Read the blog post: ${p.title}`} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" 
                          />
                        </div>
                      ) : (
                        <div className="aspect-[16/10] bg-surface-muted flex items-center justify-center">
                          <Icon name="Image" size="md" color="muted" />
                        </div>
                      )}
                      <Stack direction="column" gap="sm" className="p-lg">
                        <Text size="xs" color="primary" weight="medium" className="uppercase tracking-widest">
                          {p.kindSlug === "guide" ? "Guide" : "Story"}
                        </Text>
                        <Heading level={3} size="sm" weight="bold" color="primary">
                          {p.title}
                        </Heading>
                        {p.dek && <Text size="sm" color="muted" className="line-clamp-2">{p.dek}</Text>}
                      </Stack>
                    </Stack>
                  </Surface>
                </Link>
              ))}
            </Grid>
          ) : (
            <div className="py-20 text-center">
              <Text color="muted">
                {data.insights.emptyText}
              </Text>
            </div>
          )}
        </Stack>
      </Container>
    </Surface>
  );
}
