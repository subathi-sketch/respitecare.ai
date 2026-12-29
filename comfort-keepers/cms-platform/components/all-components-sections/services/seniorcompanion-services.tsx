import { Surface, Container, Icon } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionServicesProps {
  servicesData: LocationData["services"];
  cityLabel: string;
  services: any[];
}

export function SeniorCompanionServices({ servicesData, cityLabel, services }: SeniorCompanionServicesProps) {
  if (!servicesData || services.length === 0) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF7F2]/40">
      <Container size="lg" padX="lg">
        <div className="space-y-12">
          <div className="text-center space-y-4 max-w-[34rem] mx-auto">
            <span className="text-[9px] text-primary font-black uppercase tracking-widest text-primary block">
              {servicesData.kicker}
            </span>
            <h2 className="font-display font-black text-xl md:text-3xl text-stone-900 tracking-tight">
              {servicesData.title}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {services.slice(0, 4).map((s) => (
              <Surface key={s.databaseId} pad="lg" radius="2xl" border className="bg-white hover:border-primary transition-all duration-300 flex flex-col justify-between p-6 hover:shadow-md">
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name={s.icon as any} size="sm" color="primary" />
                  </div>
                  <h3 className="text-xs font-bold text-stone-900 leading-snug">
                    {s.title}
                  </h3>
                  {s.summary && (
                    <p className="text-[11px] text-stone-600 leading-relaxed font-light line-clamp-3">
                      {s.summary}
                    </p>
                  )}
                </div>
                <div className="pt-4 border-t border-stone-100 mt-6">
                  <a href="#contact-form" className="text-[10px] text-primary font-bold">Inquire →</a>
                </div>
              </Surface>
            ))}
          </div>
        </div>
      </Container>
    </Surface>
  );
}
