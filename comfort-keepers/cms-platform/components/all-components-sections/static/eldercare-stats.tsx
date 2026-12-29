import { Container, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareStats({
  data,
}: {
  data: LocationData;
}) {
  if (!data.stats) return null;

  const { kicker, title, items } = data.stats;

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <Container size="lg" padX="lg">
        {/* Label */}
        <div className="text-center mb-14">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-primary mb-4 block">
            {kicker}
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-gray-900 leading-tight max-w-[36rem] mx-auto">
            {title}
          </h2>
        </div>

        {/* Bottom educational strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className="flex gap-5 items-start p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                <Icon name={item.icon as any} size="md" className="text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                <p
                  className="text-gray-500 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: item.desc.replace(/\{cityLabel\}/g, data.cityLabel) }}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
