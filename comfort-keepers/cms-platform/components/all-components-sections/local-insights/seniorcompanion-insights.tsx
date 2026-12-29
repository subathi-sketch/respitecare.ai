import Link from "next/link";
import { Surface, Container, Icon, Image } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionInsightsProps {
  insights: LocationData["insights"];
  cityLabel: string;
  posts: any[];
}

export function SeniorCompanionInsights({ insights, cityLabel, posts }: SeniorCompanionInsightsProps) {
  if (!insights) return null;

  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides].filter(
    (p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i
  );
  const recentPosts = allFeatured.length > 0 ? allFeatured.slice(0, 3) : [];

  // Canonical aliases for this brand: caregivers (story) + handbooks (guide).
  const getAlias = (kindSlug: string | null) =>
    kindSlug === "story" ? "caregivers" : "handbooks";

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF9F5]/20">
      <Container size="lg" padX="lg">
        <div className="space-y-12">
          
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

          {recentPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentPosts.map((p, idx) => {
                const isHighlighted = idx === 1;

                return (
                  <Link key={p.databaseId} href={`/${getAlias(p.kindSlug)}/${p.slug}`} className="group block h-full">
                    <Surface 
                      variant="default" 
                      radius="2xl" 
                      border 
                      className={`h-full overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:translate-y-[-4px] ${
                        isHighlighted 
                          ? "bg-[#FAF7F2]/60 border-primary/30 shadow-md shadow-stone-100" 
                          : "bg-white border-stone-200/40 shadow-sm"
                      }`}
                    >
                      <div className="flex flex-col">
                        {p.heroImage?.sourceUrl ? (
                          <div className="aspect-[16/10] relative w-full overflow-hidden bg-stone-100">
                            <Image 
                              fill 
                              src={p.heroImage.sourceUrl} 
                              alt={p.title} 
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-105" 
                            />
                            {isHighlighted && (
                              <div className="absolute top-3 left-3 bg-primary/95 text-stone-50 text-[8px] font-black tracking-widest uppercase px-3 py-1 rounded-lg shadow-sm">
                                Editor's Pick
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="aspect-[16/10] bg-stone-100 flex items-center justify-center">
                            <Icon name="BookOpen" size="md" className="text-stone-300" />
                          </div>
                        )}
                        
                        <div className="p-6 md:p-8 space-y-3">
                          <span className="text-[8px] text-primary font-black uppercase tracking-widest block text-primary">
                            {p.kindSlug === "guide" ? "Guide Overview" : "True Story"}
                          </span>
                          <h3 className="font-display font-bold text-base text-stone-900 group-hover:text-primary transition-colors tracking-tight line-clamp-2 leading-snug">
                            {p.title}
                          </h3>
                          {p.dek && (
                            <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                              {p.dek}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="p-6 md:p-8 border-t border-stone-100/60 bg-stone-50/20 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-[10px]">
                            👤
                          </div>
                          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                            {p.author?.name || "Care Specialist"}
                          </span>
                        </div>
                        <span className="text-xs text-primary font-bold group-hover:translate-x-1 transition-transform">
                          Read →
                        </span>
                      </div>
                    </Surface>
                  </Link>
                );
              })}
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
