import { Container, Icon, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareServices({
  services,
  data,
}: {
  services: any[];
  data: LocationData;
}) {
  if (!data.services) return null;
  const cityLabel = data.cityLabel;
  const { kicker, title, description } = data.services;

  return (
    <section id="services" className="py-12 md:py-16 lg:py-24 bg-white">
      <Container size="lg" padX="lg">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-[42rem] space-y-4">
            <Text size="xs" weight="bold" className="uppercase tracking-[0.3em] text-primary">{kicker}</Text>
            <h2 className="font-display font-black text-4xl md:text-6xl text-gray-900">
              {title}
            </h2>
          </div>
          {description && (
            <p className="text-gray-500 text-lg max-w-[28rem] text-left">
              {description}
            </p>
          )}
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((s, idx) => {
            const displayIcon = s.icon || "Activity";

            return (
              <div
                key={s.databaseId}
                className="group relative bg-white p-6 md:p-10 lg:p-14 rounded-3xl md:rounded-[3.5rem] border border-gray-100 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 overflow-hidden"
              >
                {/* Background Numbering */}
                <span className="absolute -top-6 -right-6 text-[10rem] font-black text-gray-50 leading-none select-none group-hover:text-primary/5 transition-colors duration-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <Icon name={displayIcon} size="lg" className="group-hover:text-white" />
                    </div>
                    <h3 className="font-display font-black text-3xl text-gray-900 tracking-tight">{s.title}</h3>
                  </div>

                  <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-[28rem]">
                    {s.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
