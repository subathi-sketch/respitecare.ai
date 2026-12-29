import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionPledgeProps {
  pledge: LocationData["pledge"];
  cityLabel: string;
}

export function SeniorCompanionPledge({ pledge, cityLabel }: SeniorCompanionPledgeProps) {
  if (!pledge) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-white">
      <Container size="lg" padX="lg">
        <div className="bg-stone-950 text-stone-50 p-10 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden group text-center max-w-[54rem] mx-auto">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
          
          <div className="space-y-8 relative z-10 max-w-[36rem] mx-auto">
            <div className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/20 rounded-full px-4 py-1.5 mx-auto">
              <span className="text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
                {pledge.kicker}
              </span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl text-stone-50 leading-tight">
              {pledge.title.split("<br />").map((text, idx) => (
                <span key={idx}>
                  {text}
                  {idx < pledge.title.split("<br />").length - 1 && <br />}
                </span>
              ))}
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed font-light">
              {pledge.description}
            </p>
            
            <div className="h-[1px] bg-white/10" />
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-left">
              {pledge.items.map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <span className="text-xs font-bold text-stone-50 block">{item.title}</span>
                  <span className="text-[10px] text-stone-400 block leading-normal">{item.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
