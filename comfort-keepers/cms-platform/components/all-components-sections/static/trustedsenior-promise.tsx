import { Surface, Container, Icon } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorPromiseProps {
  promise: LocationData["promise"];
  cityLabel: string;
}

export function TrustedSeniorPromise({ promise, cityLabel }: TrustedSeniorPromiseProps) {
  if (!promise) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-white">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left dark panel */}
          <div className="lg:col-span-7 bg-stone-950 text-stone-50 p-10 md:p-14 rounded-[2.5rem] shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-[80px]" />
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/20 rounded-full px-4 py-1.5">
                <span className="text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
                  {promise.kicker}
                </span>
              </div>
              <h3 className="font-display font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl text-stone-50 leading-tight">
                {promise.title.split("<br />").map((text, idx) => (
                  <span key={idx}>
                    {text}
                    {idx < promise.title.split("<br />").length - 1 && <br />}
                  </span>
                ))}
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed font-light max-w-[28rem]">
                {promise.description}
              </p>
            </div>

            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10 relative z-10">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-display font-black text-xs text-primary shrink-0">
                {promise.percentage}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-stone-50">{promise.percentageLabel}</span>
                <span className="text-xs text-stone-400">{promise.percentageSub}</span>
              </div>
            </div>
          </div>

          {/* Right staggered points column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {promise.items.map((item, idx) => (
              <Surface key={idx} pad="lg" radius="2xl" border className="bg-white hover:border-primary/30 hover:shadow-sm transition-all duration-300 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center border border-stone-100 shrink-0">
                  <Icon name={item.icon as any} size="sm" color="primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-light mt-1">
                    {item.desc}
                  </p>
                </div>
              </Surface>
            ))}
          </div>

        </div>
      </Container>
    </Surface>
  );
}
