import Link from "next/link";
import { Container } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareSigns({
  data,
}: {
  data: LocationData;
}) {
  if (!data.signs) return null;

  const { kicker, title, description, items, calloutText, calloutButtonText } = data.signs;

  return (
    <section className="py-16 lg:py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-primary/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <Container size="lg" padX="lg" className="relative z-10">
        {/* Header */}
        <div className="max-w-[48rem] mb-14">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-primary mb-5">
            {kicker}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl lg:text-6xl leading-tight text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-gray-500 text-base md:text-xl leading-relaxed">
            {description}
          </p>
        </div>

        {/* Numbered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className="group border border-gray-200 rounded-3xl p-8 bg-white hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 flex flex-col gap-4">
              <span className="font-display font-black text-4xl text-primary/20 group-hover:text-primary/50 transition-colors select-none">
                {item.num}
              </span>
              <h3 className="font-display font-bold text-xl text-gray-900 leading-tight">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex flex-col sm:flex-row items-center gap-6">
          <Link
            href="#contact-form"
            className="px-10 py-4 rounded-full bg-primary text-white font-bold uppercase tracking-widest text-[10px] hover:brightness-110 transition-all shadow-lg"
          >
            {calloutButtonText}
          </Link>
          <span className="text-gray-400 text-sm">
            {calloutText}
          </span>
        </div>
      </Container>
    </section>
  );
}
