import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorFaqProps {
  faq: LocationData["faq"];
  cityLabel: string;
  faqs: any[];
}

export function TrustedSeniorFaq({ faq, cityLabel, faqs }: TrustedSeniorFaqProps) {
  if (!faq || faqs.length === 0) return null;

  return (
    <Surface variant="default" pad="2xl" className="border-t border-stone-200/50 bg-white">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start py-8">
          
          {/* Left Title Column */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-8">
            {faq.kicker && (
              <span className="text-[9px] text-primary font-black uppercase tracking-widest block text-primary">
                {faq.kicker}
              </span>
            )}
            <h2 className="font-display font-black text-xl md:text-3xl text-stone-900 tracking-tight">
              {faq.title}
            </h2>
            {faq.description && (
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                {faq.description}
              </p>
            )}
          </div>

          {/* Right Accordions Column */}
          <div className="lg:col-span-8 space-y-4">
            {faqs.map((f) => (
              <Surface key={f.databaseId} variant="default" radius="2xl" border className="overflow-hidden bg-stone-50/20 hover:border-primary/45 transition-colors duration-300">
                <details className="group">
                  <summary className="cursor-pointer list-none flex items-center justify-between p-6 gap-4 hover:bg-stone-50 transition-colors">
                    <span className="text-sm font-bold text-stone-900 leading-snug">{f.question}</span>
                    <span className="text-primary font-light text-xl flex-shrink-0 transition-transform group-open:rotate-45 leading-none text-primary">+</span>
                  </summary>
                  <div className="px-6 pb-6 border-t border-stone-100 pt-5 bg-white">
                    <p className="text-xs text-stone-600 leading-relaxed font-light">{f.answer}</p>
                  </div>
                </details>
              </Surface>
            ))}
          </div>

        </div>
      </Container>
    </Surface>
  );
}
