import Link from "next/link";
import { Surface, Container, Stack, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareInsights({
  posts,
  data
}: {
  posts: any[];
  data: LocationData;
}) {
  const getAlias = (kindSlug: string | null) => {
    if (kindSlug === "story") return "caregivers";
    return "handbooks";
  };

  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides].filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);
  const recentPosts = allFeatured.length > 0 ? allFeatured.slice(0, 3) : [];

  return (
    <Surface pad="2xl" variant="muted" className="bg-stone-50 border-t border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="space-y-xl">
          <div className="flex flex-col md:flex-row items-baseline justify-between gap-md border-b border-stone-200 pb-md">
            <Heading level={2} size="lg" weight="bold" className="text-stone-900 font-display">
              {data.insights.title}
            </Heading>
            <Link href={data.insights.linkHref ?? "/handbooks"} className="text-sm font-bold text-[#B45F3E] hover:underline flex items-center gap-1">
              {data.insights.linkText ?? "View all resources"} <Icon name="ArrowRight" size="sm" className="inline" />
            </Link>
          </div>

          {recentPosts.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
              {/* Large Featured Card (First item) */}
              <div className="lg:col-span-2">
                <Link href={`/${getAlias(recentPosts[0].kindSlug)}/${recentPosts[0].slug}`} className="group block h-full">
                  <Surface variant="default" radius="2xl" className="h-full overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="aspect-[16/9] relative overflow-hidden bg-stone-100">
                      {recentPosts[0].heroImage?.sourceUrl ? (
                        <Image
                          src={recentPosts[0].heroImage.sourceUrl}
                          alt={recentPosts[0].title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 800px"
                          className="object-cover transition-transform duration-500 group-hover:scale-103"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center"><Icon name="Image" size="lg" color="muted" /></div>
                      )}
                    </div>
                    <Stack direction="column" gap="sm" className="p-xl flex-1 justify-center">
                      <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest text-[#B45F3E]">
                        Featured {recentPosts[0].kindSlug}
                      </Text>
                      <Heading level={3} size="md" weight="bold" className="text-stone-900 group-hover:text-[#B45F3E] transition-colors leading-tight">
                        {recentPosts[0].title}
                      </Heading>
                      {recentPosts[0].dek && (
                        <Text size="sm" className="text-stone-500 line-clamp-3 leading-relaxed">
                          {recentPosts[0].dek}
                        </Text>
                      )}
                    </Stack>
                  </Surface>
                </Link>
              </div>

              {/* Vertical list stack of next 2 items */}
              <div className="flex flex-col gap-lg justify-between">
                {recentPosts.slice(1, 3).map((p) => (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block flex-1">
                    <Surface variant="default" radius="2xl" className="h-full overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300 p-lg flex flex-col justify-between">
                      <Stack direction="column" gap="sm">
                        <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest text-[#B45F3E]">
                          {p.kindSlug === "guide" ? "Guide" : "Story"}
                        </Text>
                        <Heading level={3} size="sm" weight="bold" className="text-stone-900 group-hover:text-[#B45F3E] transition-colors line-clamp-2 leading-snug">
                          {p.title}
                        </Heading>
                      </Stack>
                      <div className="pt-md border-t border-stone-50 flex items-center justify-between text-xs text-stone-400">
                        <span>By {p.author?.name || "Advisor"}</span>
                        <span className="text-[#B45F3E] font-bold group-hover:underline">{data.insights.readMoreText ?? "Read →"}</span>
                      </div>
                    </Surface>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Text className="text-stone-600">{data.insights.emptyText}</Text>
          )}
        </div>
      </Container>
    </Surface>
  );
}
