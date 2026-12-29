import { Surface, Container, Icon } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorServicesProps {
  servicesData: LocationData["services"];
  cityLabel: string;
  services: any[];
}

export function TrustedSeniorServices({ servicesData, cityLabel, services }: TrustedSeniorServicesProps) {
  if (!servicesData || services.length === 0) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF7F2]/40">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Asymmetric Sidebar: Need Urgent Help Banner */}
          <div className="lg:col-span-4 bg-stone-900 text-stone-50 p-10 rounded-[2rem] shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/30 rounded-full px-4 py-1.5 text-[9px] font-black text-primary uppercase tracking-wider">
                {servicesData.kicker}
              </span>
              <h3 className="font-display font-black text-lg sm:text-2xl text-stone-100 leading-tight">
                {servicesData.calloutTitle}
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                {servicesData.calloutDesc}
              </p>
            </div>
            <div className="pt-10">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center w-full bg-primary text-primary-fg font-bold uppercase tracking-widest py-4.5 rounded-xl text-[10px] hover:opacity-95 hover:shadow-md transition-all text-center cursor-pointer duration-300"
              >
                {servicesData.calloutButtonText}
              </a>
            </div>
          </div>

          {/* Right Services List: Modern Asymmetrical 2x2 Grid */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[9px] text-primary font-black uppercase tracking-widest text-primary block">
                {servicesData.kicker}
              </span>
              <h2 className="font-display font-black text-lg md:text-2xl text-stone-900 tracking-tight">
                {servicesData.title}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.slice(0, 4).map((s) => (
                <Surface key={s.databaseId} pad="lg" radius="2xl" border className="bg-white hover:border-primary transition-colors duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon name={s.icon as any} size="sm" color="primary" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-stone-900">
                      {s.title}
                    </h3>
                    {s.summary && (
                      <p className="text-xs text-stone-600 leading-relaxed font-light line-clamp-2">
                        {s.summary}
                      </p>
                    )}
                  </div>
                </Surface>
              ))}
            </div>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
