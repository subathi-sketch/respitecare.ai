import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorPillarsProps {
  pillars: LocationData["pillars"];
  cityLabel: string;
}

export function TrustedSeniorPillars({ pillars, cityLabel }: TrustedSeniorPillarsProps) {
  if (!pillars) return null;

  return (
    <Surface id="locations" pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF9F5]/40">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (Sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
              <span className="text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
                {pillars.kicker}
              </span>
            </div>
            <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-900 leading-tight tracking-tight">
              {pillars.title}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-light">
              {pillars.description}
            </p>
          </div>

          {/* Right Column (Progression Deck) */}
          <div className="lg:col-span-7 space-y-6">
            {pillars.items.map((p, idx) => (
              <Surface key={idx} pad="lg" radius="2xl" border className="bg-white hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md">
                <div className="flex gap-6 items-start">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-display font-black text-xs text-primary shrink-0">
                    {p.num}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-stone-900">
                      {p.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed font-light mt-1">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Surface>
            ))}
          </div>

        </div>
      </Container>
    </Surface>
  );
}
