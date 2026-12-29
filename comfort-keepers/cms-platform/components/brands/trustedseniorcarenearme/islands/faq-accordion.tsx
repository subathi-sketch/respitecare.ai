"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";

export type AccordionFaq = { id: number; question: string; answer: string };

/**
 * Client island: the accordion is the only interactive part of the FAQ section.
 */
export function FaqAccordion({ faqs }: { faqs: AccordionFaq[] }) {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="mt-14 lg:mt-36 mb-12 pt-12 lg:pt-24 border-t border-stone-200/60">
      <div className="flex flex-col items-center text-center gap-3 mb-16 max-w-[36rem] mx-auto">
        <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-primary">
          <MessageSquare className="w-3.5 h-3.5 text-primary" />
          <span>Explaining Senior Care Support</span>
        </span>
        <h2 className="font-display font-black text-3xl text-stone-900 leading-tight tracking-tight mt-1">
          Frequently Asked Questions
        </h2>
        <p className="text-stone-600 text-body-sm font-normal leading-relaxed">
          Understand hourly packages, funding models, physical care coordinators, and direct caregiver
          consultation setup.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {faqs.map((faq) => {
          const isOpen = openFaqId === faq.id;
          return (
            <div
              key={faq.id}
              onClick={() => toggleFaq(faq.id)}
              className={`p-6 rounded-[2rem] border transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isOpen
                  ? "bg-white border-primary/20 shadow-md ring-1 ring-primary/5"
                  : "bg-white/60 border-stone-200/40 hover:bg-white hover:border-stone-300/60 shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3
                  className={`text-body-md font-black font-display tracking-tight transition-colors ${
                    isOpen ? "text-primary" : "text-stone-900"
                  }`}
                >
                  {faq.question}
                </h3>
                <div
                  className={`w-6 h-6 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center transition-all flex-shrink-0 ${
                    isOpen
                      ? "bg-primary text-primary-fg border-primary rotate-45"
                      : "text-stone-600 group-hover:border-stone-300"
                  }`}
                >
                  <span className="text-xs font-black">+</span>
                </div>
              </div>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  isOpen ? "max-h-[300px] mt-4 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-body-sm text-stone-600 font-normal leading-relaxed pt-3 border-t border-stone-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
