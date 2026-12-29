import Link from "next/link";
import { Surface, Container, Grid, Heading, Text, Stack, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareInsights({
  posts,
  data
}: {
  posts: any[];
  data: LocationData;
}) {
  if (posts.length === 0) return null;

  return (
    <Surface pad="none" className="py-20 md:py-28 bg-white border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="flex items-center justify-between mb-xl">
          <Heading level={2} size="lg" weight="bold" className="text-stone-900">
            {data.insights.title}
          </Heading>
          <Link href="/handbooks" className="text-sm font-bold text-primary hover:underline">
            View all articles →
          </Link>
        </div>
        <Grid columns="3" gap="lg">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.databaseId} href={`/${p.kindSlug === "guide" ? "handbooks" : "caregivers"}/${p.slug}`} className="group block h-full">
              <Surface variant="default" radius="2xl" border className="h-full overflow-hidden hover:border-primary hover:shadow-md transition-all duration-300 bg-white">
                {p.heroImage && (
                  <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                    <Image src={p.heroImage.sourceUrl} alt={p.title} fill className="object-cover group-hover:scale-103 transition-transform duration-500" />
                  </div>
                )}
                <Stack direction="column" gap="sm" className="p-lg">
                  <Text size="xs" color="primary" weight="bold" className="uppercase tracking-wider">{p.kindSlug}</Text>
                  <Heading level={3} size="sm" weight="bold" className="text-stone-900 group-hover:text-primary transition-colors leading-snug line-clamp-2">{p.title}</Heading>
                  {p.dek && <Text size="sm" color="muted" className="line-clamp-2 leading-relaxed font-light">{p.dek}</Text>}
                </Stack>
              </Surface>
            </Link>
          ))}
        </Grid>
      </Container>
    </Surface>
  );
}
