import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorTestimonialsProps {
  testimonialsData: LocationData["testimonials"];
  cityLabel: string;
  testimonials: any[];
}

export function TrustedSeniorTestimonials({ testimonialsData, cityLabel, testimonials }: TrustedSeniorTestimonialsProps) {
  if (!testimonialsData || testimonials.length === 0) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-white">
      <Container size="lg" padX="lg">
        <div className="max-w-[48rem] mx-auto text-center space-y-10">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] text-primary font-black uppercase tracking-[0.15em] text-primary">
            {testimonialsData.kicker}
          </span>
          
          <div className="space-y-8 relative">
            {/* Large high-end quote marks */}
            <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-8xl text-stone-100 font-serif leading-none pointer-events-none select-none">
              “
            </span>
            
            <p className="font-serif italic text-xl md:text-2xl text-stone-800 leading-relaxed max-w-[42rem] mx-auto relative z-10">
              {testimonials[0].quote}
            </p>
            
            <div className="flex flex-col items-center">
              <span className="text-sm font-bold text-stone-900">
                {testimonials[0].authorName}
              </span>
              {testimonials[0].authorRole && (
                <span className="text-xs text-stone-500 font-light mt-0.5">
                  {testimonials[0].authorRole}
                </span>
              )}
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest mt-2 text-primary">
                {testimonials[0].city || cityLabel} {testimonialsData.emptyText?.replace(cityLabel, '').trim() || 'Resident'}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
