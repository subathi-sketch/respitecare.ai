import Link from "next/link";
import { Surface, Container, Icon, Image } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorInsightsProps {
  insights: LocationData["insights"];
  cityLabel: string;
  posts: any[];
}

export function TrustedSeniorInsights({ insights, cityLabel, posts }: TrustedSeniorInsightsProps) {
  if (!insights) return null;

  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides].filter(
    (p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i
  );
  const recentPosts = allFeatured.length > 0 ? allFeatured.slice(0, 6) : [];

  // Canonical aliases for this brand: caregivers (story) + handbooks (guide).
  const getAlias = (kindSlug: string | null) =>
    kindSlug === "story" ? "caregivers" : "handbooks";

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF9F5]/20">
      <Container size="lg" padX="lg">
        <div className="space-y-12">
          
          {/* Split Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200/40 pb-8">
            <div className="space-y-2">
              <span className="text-[9px] text-primary font-black uppercase tracking-widest text-primary block">
                {insights.kicker}
              </span>
              <h2 className="font-display font-black text-xl md:text-3xl text-stone-900 tracking-tight">
                {insights.title}
              </h2>
            </div>
            <p className="text-xs text-stone-500 font-light max-w-[20rem]">
              Helpful articles and local caregiver stories to help you navigate aging in place within the {cityLabel} community.
            </p>
          </div>

          {/* Dynamic Blog Grid */}
          {recentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((p) => (
                <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block">
                  <Surface variant="default" radius="2xl" border className="h-full overflow-hidden bg-white hover:border-primary hover:shadow-xl transition-all duration-300">
                    <div className="flex flex-col h-full">
                      {p.heroImage?.sourceUrl ? (
                        <div className="aspect-[16/10] relative w-full overflow-hidden bg-stone-100">
                          <Image 
                            fill 
                            src={p.heroImage.sourceUrl} 
                            alt={p.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          />
                        </div>
                      ) : (
                        <div className="aspect-[16/10] bg-stone-100 flex items-center justify-center">
                          <Icon name="Image" size="md" className="text-stone-300" />
                        </div>
                      )}
                      <div className="p-8 flex flex-col flex-grow justify-between gap-6">
                        <div className="space-y-3">
                          <span className="text-[9px] text-primary font-black uppercase tracking-widest block text-primary">
                            {p.kindSlug === "guide" ? "Guide" : "Story"}
                          </span>
                          <h3 className="font-display font-bold text-base text-stone-900 group-hover:text-primary transition-colors line-clamp-2">
                            {p.title}
                          </h3>
                          {p.dek && (
                            <p className="text-xs text-stone-600 line-clamp-2 font-light leading-relaxed">
                              {p.dek}
                            </p>
                          )}
                        </div>
                        
                        <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                            {p.author?.name || "Trusted Staff"}
                          </span>
                          <span className="text-xs text-primary font-bold group-hover:translate-x-1 transition-transform text-primary">
                            {insights.readMoreText || "Read →"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Surface>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-white rounded-3xl border border-stone-200/40 shadow-inner">
              <p className="text-stone-400 text-sm font-light">
                {insights.emptyText}
              </p>
            </div>
          )}

        </div>
      </Container>
    </Surface>
  );
}
