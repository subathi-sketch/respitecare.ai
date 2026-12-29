import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionTimelineProps {
  timeline: LocationData["timeline"];
  cityLabel: string;
}

export function SeniorCompanionTimeline({ timeline, cityLabel }: SeniorCompanionTimelineProps) {
  if (!timeline) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF7F2]">
      <Container size="lg" padX="lg">
        <div className="flex flex-col items-center text-center gap-4 mb-14 max-w-[36rem] mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
            {timeline.kicker}
          </span>
          <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-900 mt-2">
            {timeline.title}
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed font-light">
            {timeline.description}
          </p>
        </div>

        <div className="relative border-l border-stone-200/80 ml-4 md:ml-32 space-y-12">
          {timeline.steps.map((step, i) => (
            <div key={i} className="relative group pl-8 md:pl-12">
              {/* Left floating time block */}
              <div className="hidden md:flex absolute right-full top-1 mr-12 flex-col items-end text-right w-24">
                <span className="text-[10px] font-black text-primary uppercase tracking-wider">{step.hours.split(" ")[0]}</span>
                <span className="text-xs font-light text-stone-400">{step.hours.split(" ").slice(1).join(" ")}</span>
              </div>
              
              {/* Timeline center dot */}
              <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-primary group-hover:scale-125 transition-transform" />
              
              <Surface pad="xl" radius="2xl" border className="bg-white hover:border-primary hover:shadow-xl transition-all duration-500 p-8 flex flex-col md:flex-row justify-between gap-6">
                <div className="space-y-4 max-w-[28rem]">
                  <span className="text-[9px] text-primary font-black uppercase tracking-widest block">Phase {i+1}</span>
                  <h3 className="font-display font-black text-lg text-stone-900">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
                <div className="md:border-l md:border-stone-100 md:pl-8 flex flex-col justify-center min-w-[12rem]">
                  <ul className="space-y-2">
                    {step.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-stone-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Surface>
            </div>
          ))}
        </div>
      </Container>
    </Surface>
  );
}
