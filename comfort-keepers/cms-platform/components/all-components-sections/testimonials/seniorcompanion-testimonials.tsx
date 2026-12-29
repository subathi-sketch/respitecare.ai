import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionTestimonialsProps {
  testimonialsData: LocationData["testimonials"];
  cityLabel: string;
  testimonials: any[];
}

export function SeniorCompanionTestimonials({ testimonialsData, cityLabel, testimonials }: SeniorCompanionTestimonialsProps) {
  if (!testimonialsData || testimonials.length === 0) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-white">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch max-w-[54rem] mx-auto">
          {/* Voice 1 */}
          <div className="bg-stone-50/40 border border-stone-100 p-8 rounded-[2.25rem] flex flex-col justify-between">
            <p className="font-serif italic text-sm text-stone-700 leading-relaxed">
              "{testimonials[0].quote}"
            </p>
            <div className="mt-6 pt-4 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-800 block">{testimonials[0].authorName}</span>
              <span className="text-[10px] text-stone-400 block mt-0.5">{testimonials[0].authorRole || `${cityLabel} Family`}</span>
            </div>
          </div>
          
          {/* Voice 2 */}
          <div className="bg-stone-50/40 border border-stone-100 p-8 rounded-[2.25rem] flex flex-col justify-between">
            <p className="font-serif italic text-sm text-stone-700 leading-relaxed">
              {testimonials[1]?.quote ? `"${testimonials[1].quote}"` : `"${testimonialsData.voice2Quote}"`}
            </p>
            <div className="mt-6 pt-4 border-t border-stone-100">
              <span className="text-xs font-bold text-stone-800 block">
                {testimonials[1]?.authorName || testimonialsData.voice2Author}
              </span>
              <span className="text-[10px] text-stone-400 block mt-0.5">
                {testimonials[1]?.authorRole || `${cityLabel} Resident`}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
