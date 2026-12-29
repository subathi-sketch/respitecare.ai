import Link from "next/link";
import { Container, Icon, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareTimeline({
  data,
}: {
  data: LocationData;
}) {
  if (!data.timeline) return null;

  const cityLabel = data.cityLabel;
  const { kicker, title, description, steps } = data.timeline;

  const formattedSteps = steps.map((s, idx) => ({
    step: s.hours,
    color: idx === 0 ? "bg-primary" : idx === 1 ? "bg-orange-500" : "bg-rose-500",
    icon: idx === 0 ? "HeartPulse" : idx === 1 ? "Brain" : "Users",
    title: s.title,
    points: s.items,
  }));

  return (
    <section className="py-16 lg:py-24 bg-[#F5F7FA]">
      <Container size="lg" padX="lg">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-[36rem]">
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              {kicker}
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-none">
              {title}
            </h2>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed max-w-[28rem] md:text-right">
            {description}
          </p>
        </div>

        {/* Timeline Cards — horizontal scroll on mobile, 3-col on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-200 rounded-3xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200 bg-white shadow-sm">
          {formattedSteps.map((col, i) => (
            <div key={i} className="p-8 md:p-10 space-y-6 group hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${col.color} text-white`}>
                  <Icon name={col.icon as any} size="sm" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                  {col.step}
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900 leading-tight">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-500 leading-snug">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Assessment prompt */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 px-6 py-5 bg-white border border-gray-200 rounded-2xl shadow-sm">
          <p className="text-gray-700 text-sm font-medium leading-snug max-w-[44rem]">
            <span className="font-bold text-gray-900">Quick self-check:</span> {data.timeline.calloutText || `If your loved one cannot be left alone safely for 4+ hours, or if nighttime episodes are frequent — it is time to explore 24-hour care in ${cityLabel}.`}
          </p>
          <Link
            href="#contact-form"
            className="whitespace-nowrap px-7 py-3 rounded-xl bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:brightness-95 transition-all shadow-md flex-shrink-0"
          >
            {data.timeline.calloutButtonText || "Get a Free Assessment"}
          </Link>
        </div>
      </Container>
    </section>
  );
}
