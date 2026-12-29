import Link from "next/link";
import { Container, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareInsights({
  posts,
  data,
}: {
  posts: any[];
  data: LocationData;
}) {
  if (!data.insights) return null;

  const {
    kicker,
    title,
    linkText = "Browse the Complete Library",
    linkHref = "/handbooks",
  } = data.insights;

  // Filter posts
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);
  const recentPosts = allFeatured.length > 1 ? allFeatured.slice(1, 7) : allFeatured;

  const getAlias = (kindSlug: string | null) => kindSlug === "story" ? "caregivers" : "handbooks";

  return (
    <section id="journal" className="py-12 lg:py-20 bg-white">
      <Container size="lg" padX="lg">
        <div className="flex flex-col lg:flex-row justify-between items-baseline mb-12 gap-8">
          <div className="space-y-4">
            <Text size="xs" weight="bold" className="uppercase tracking-[0.4em] text-[#99ad7a]">{kicker}</Text>
            <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-gray-900 tracking-tight">
              {title}
            </h2>
          </div>
          <Link
            href={linkHref}
            className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-[#99ad7a] transition-colors border-b border-gray-100 pb-2 flex items-center"
          >
            {linkText}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {recentPosts.map((p) => (
            <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group">
              <article className="space-y-8 h-full flex flex-col">
                {p.heroImage?.sourceUrl && (
                  <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    <img src={p.heroImage.sourceUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="" />
                  </div>
                )}
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-[#99ad7a]"></span>
                    <Text size="xs" weight="bold" className="uppercase tracking-widest text-[#99ad7a]">{p.kindSlug || 'Guide'}</Text>
                  </div>
                  <h4 className="font-display font-bold text-2xl text-gray-900 leading-tight group-hover:text-[#99ad7a] transition-colors">
                    {p.title}
                  </h4>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
