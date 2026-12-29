import Link from "next/link";
import { Container, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCarePillars({
  data,
}: {
  data: LocationData;
}) {
  if (!data.pillars) return null;

  const cityLabel = data.cityLabel;
  const { kicker, title, description, items: steps } = data.pillars;

  return (
    <section className="py-16 lg:py-24 bg-white border-y border-gray-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Sticky left label */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-6">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              {kicker}
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl text-gray-900 leading-tight">
              {title}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              {description}
            </p>
            <Link
              href="#contact-form"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary border-b border-primary/30 pb-1 hover:border-primary transition-colors"
            >
              Start today <Icon name="ArrowRight" size="sm" />
            </Link>
          </div>

          {/* Right: process steps */}
          <div className="lg:col-span-8 space-y-0 divide-y divide-gray-100">
            {steps.map((step, i) => (
              <div key={i} className="group flex gap-8 py-10 hover:bg-gray-50/50 transition-colors px-2 -mx-2 rounded-2xl">
                <span className="font-display font-black text-5xl text-gray-100 group-hover:text-primary/20 transition-colors select-none flex-shrink-0 leading-none mt-1">
                  {step.num}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-gray-900 leading-tight group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-base leading-relaxed">
                    {step.desc.replace(/\{cityLabel\}/g, cityLabel)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
