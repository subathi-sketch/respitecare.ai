import { Container, Stack, Text, Icon } from "@/components/primitives";
import type { LocationData } from "../types";
import { resolveServiceIcon } from "@/lib/brands/icons";

export function ElderCareServices({
  services,
  data,
}: {
  services: any[];
  data: LocationData;
}) {
  if (!data.services) return null;

  const { kicker, title } = data.services;

  return (
    <section id="services" className="py-12 lg:py-20 bg-white relative overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#99ad7a]/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#DCCCAC]/20 rounded-full blur-3xl"></div>

      <Container size="lg" padX="lg">
        <div className="max-w-[42rem] mb-10">
          <Text size="xs" weight="bold" className="uppercase tracking-[0.4em] text-[#99ad7a] mb-2 block">
            {kicker}
          </Text>
          <h2 className="font-display font-black text-3xl md:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-tight">
            {title}
          </h2>
        </div>

        <Stack direction="column" gap="none" className="space-y-12 md:space-y-20 lg:space-y-32">
          {services.map((s, idx) => {
            const isEven = idx % 2 === 1;
            const displayIcon = resolveServiceIcon(s.title, s.icon);

            return (
              <div key={s.databaseId} className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>
                {/* Visual Side */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="aspect-[4/3] rounded-[3rem] bg-gray-50 overflow-hidden relative border border-gray-100 shadow-xl transition-all duration-500 group-hover:shadow-2xl">
                    <div className="absolute inset-0 bg-[#DCCCAC]/5 mix-blend-multiply transition-opacity group-hover:opacity-0"></div>
                    <div className="flex items-center justify-center h-full">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-[#99ad7a]/10 flex items-center justify-center text-[#99ad7a] transform transition-transform duration-700 group-hover:scale-110">
                        <Icon name={displayIcon as any} size="lg" className="w-12 h-12" />
                      </div>
                    </div>
                    {/* Background Number */}
                    <span className={`absolute bottom-6 ${isEven ? 'left-10' : 'right-10'} text-[8rem] font-black text-gray-900/5 select-none`}>
                      0{idx + 1}
                    </span>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <div className="inline-block px-4 py-1 rounded-full bg-[#99ad7a]/10 border border-[#99ad7a]/20">
                      <Text size="xs" weight="bold" className="uppercase tracking-[0.2em] text-[#99ad7a]">Service Module</Text>
                    </div>
                    <h3 className="font-display font-black text-4xl text-gray-900 tracking-tight">{s.title}</h3>
                  </div>
                  <p className="text-gray-500 text-base md:text-xl leading-relaxed max-w-[32rem]">
                    {s.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </Stack>
      </Container>
    </section>
  );
}
