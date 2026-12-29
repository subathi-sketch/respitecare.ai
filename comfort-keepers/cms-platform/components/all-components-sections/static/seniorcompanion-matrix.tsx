import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionMatrixProps {
  matrix: LocationData["matrix"];
  cityLabel: string;
}

export function SeniorCompanionMatrix({ matrix, cityLabel }: SeniorCompanionMatrixProps) {
  if (!matrix) return null;

  return (
    <Surface id="about-pillars" pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF9F5]/40">
      <Container size="lg" padX="lg">
        <div className="text-center mb-16 space-y-4 max-w-[34rem] mx-auto">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5">
            <span className="text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
              {matrix.kicker}
            </span>
          </div>
          <h2 className="font-display font-black text-xl md:text-3xl text-stone-900 tracking-tight">
            {matrix.title}
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed font-light">
            {matrix.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {matrix.items.map((p, idx) => (
            <Surface key={idx} pad="lg" radius="2xl" border className="bg-white hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between p-8">
              <div className="space-y-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-display font-black text-xs text-primary shrink-0">
                  {p.num}
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  {p.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>
              <div className="pt-6 border-t border-stone-100 mt-6">
                <span className="text-[9px] text-primary font-black uppercase tracking-wider block">Dimension Match Approved</span>
              </div>
            </Surface>
          ))}
        </div>
      </Container>
    </Surface>
  );
}
