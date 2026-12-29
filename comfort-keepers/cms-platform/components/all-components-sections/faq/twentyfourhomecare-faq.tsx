import { Container, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareFaq({
  faqs,
  data,
}: {
  faqs: any[];
  data: LocationData;
}) {
  const cityLabel = data.cityLabel;

  if (faqs.length === 0) return null;

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-[#F8FAFC]">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <div className="lg:col-span-4 space-y-8 pr-4">
            <div className="w-16 h-16 rounded-full bg-[#D44015] flex items-center justify-center text-white shadow-xl shadow-[#D44015]/20">
              <Icon name="CircleHelp" size="lg" color="inverse" />
            </div>
            {data.faq?.kicker && (
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.25em] text-primary block">
                {data.faq.kicker}
              </span>
            )}
            <h2 className="font-display font-black text-4xl md:text-6xl text-[#0F172A] tracking-tight leading-[0.95]">
              {data.faq?.title || "Common Questions."}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              {data.faq?.description || `Everything you need to know about starting care in ${cityLabel}. Can't find what you're looking for? Reach out anytime.`}
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.databaseId} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                <details className="group">
                  <summary className="cursor-pointer list-none flex items-center justify-between p-8 md:p-10 gap-6">
                    <span className="font-display font-bold text-lg md:text-xl text-gray-900 pr-4 leading-tight flex-1">
                      {faq.question}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0 group-open:bg-gray-900 group-open:text-white transition-all">
                      <Icon name="Plus" size="sm" className="group-open:rotate-45 transition-transform" />
                    </div>
                  </summary>
                  <div className="px-8 md:px-10 pb-8 md:pb-10 -mt-2">
                    <p className="text-gray-500 text-lg leading-relaxed border-t border-gray-50 pt-8">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
