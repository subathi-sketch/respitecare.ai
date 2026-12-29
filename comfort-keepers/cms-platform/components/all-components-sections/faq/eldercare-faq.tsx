import { Container, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareFaq({
  faqs,
  data,
}: {
  faqs: any[];
  data: LocationData;
}) {
  if (faqs.length === 0 || !data.faq) return null;

  const { title } = data.faq;

  return (
    <section className="pb-12 lg:pb-20 bg-white">
      <Container size="lg" padX="lg">
        <div className="bg-gray-50 rounded-[4rem] p-12 md:p-14 border border-gray-100">
          <div className="max-w-[56rem]">
            <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-10 tracking-tight">
              {title}
            </h2>
            <div className="divide-y divide-gray-200">
              {faqs.map((faq) => (
                <details key={faq.databaseId} className="group py-8 first:pt-0 last:pb-0">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-8">
                    <span className="font-display font-bold text-xl md:text-2xl text-gray-900 group-hover:text-[#99ad7a] transition-colors break-words">
                      {faq.question}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0 group-open:bg-gray-900 group-open:text-white transition-all transform group-open:rotate-45">
                      <Icon name="Plus" size="sm" />
                    </div>
                  </summary>
                  <div className="pt-8">
                    <p className="text-gray-500 text-lg leading-relaxed max-w-[42rem]">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
