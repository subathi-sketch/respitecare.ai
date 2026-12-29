"use client";

import { useMemo, useState } from "react";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";

export type DeckFaq = { id: number; question: string; answer: string };

/**
 * Client island: the tabbed FAQ deck needs JS to switch the active answer.
 */
export function FaqDeck({ faqs }: { faqs: DeckFaq[] }) {
  const [activeId, setActiveId] = useState<number | null>(faqs[0]?.id ?? null);

  const activeFaq = useMemo(
    () => faqs.find((f) => f.id === activeId) ?? faqs[0] ?? null,
    [faqs, activeId]
  );

  return (
    <section className="mt-14 lg:mt-36 mb-12 pt-12 lg:pt-24 border-t border-stone-200/60">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:gap-16 items-start">
        {/* Left Column interactive questions selector */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
            <MessageSquare className="w-3.5 h-3.5 text-primary" />
            <span>Interactive Deck</span>
          </span>

          <h2 className="font-display font-black text-lg md:text-2xl lg:text-3xl text-stone-900 leading-tight tracking-tight mt-1">
            Common Inquiries
          </h2>

          <div className="flex flex-col gap-2 mt-4">
            {faqs.map((faq) => {
              const isActive = activeId === faq.id;
              return (
                <button
                  key={faq.id}
                  onClick={() => setActiveId(faq.id)}
                  aria-expanded={isActive}
                  className={`text-left p-4.5 rounded-2xl border transition-all text-body-sm font-semibold leading-relaxed cursor-pointer flex items-center justify-between ${
                    isActive
                      ? "bg-white border-primary/30 text-primary shadow-sm"
                      : "bg-transparent border-transparent hover:border-stone-200 hover:bg-stone-50 text-stone-600"
                  }`}
                >
                  <span className="pr-4 line-clamp-1">{faq.question}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-stone-400 flex-shrink-0 transition-transform ${
                      isActive ? "-rotate-90 text-primary" : ""
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column resolution answer panel */}
        <div className="lg:col-span-7">
          {activeFaq ? (
            <div className="bg-white border border-stone-200/40 p-8 md:p-10 rounded-[2.5rem] shadow-sm relative overflow-hidden h-full min-h-[16rem] flex flex-col justify-center">
              <div className="absolute top-0 left-0 w-1 bg-primary h-full" />
              <div className="flex items-center gap-2 text-stone-600 text-[10px] uppercase font-extrabold tracking-widest mb-4">
                <HelpCircle className="w-4 h-4 text-primary" />
                <span>Resolution Insight</span>
              </div>
              <h3 className="font-display font-black text-lg md:text-xl text-stone-900 leading-snug tracking-tight mb-4">
                {activeFaq.question}
              </h3>
              <p className="text-stone-600 text-body-md font-normal leading-relaxed">
                {activeFaq.answer}
              </p>
            </div>
          ) : (
            <div className="bg-stone-50/50 border border-stone-200/40 p-12 text-center rounded-[2.5rem]">
              <span className="text-stone-600 text-xs">
                Select a question on the left to display its resolution answer.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
