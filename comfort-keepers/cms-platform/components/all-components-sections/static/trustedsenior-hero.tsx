import { Surface, Container, Image } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorHeroProps {
  hero: LocationData["hero"];
  cityLabel: string;
}

export function TrustedSeniorHero({ hero, cityLabel }: TrustedSeniorHeroProps) {
  if (!hero) return null;

  return (
    <Surface pad="2xl" variant="default" className="relative overflow-hidden bg-white border-b border-stone-100">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(120%_120%_at_top_left,rgba(var(--brand-color-primary),0.02),transparent_60%)] pointer-events-none" />
      
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center py-16 relative z-10">
          
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[2px] bg-primary" />
                <span className="text-[10px] text-primary font-black uppercase tracking-[0.25em]">
                  {hero.kicker}
                </span>
              </div>
              
              <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-stone-900 leading-[1.3] tracking-tight">
                {hero.headline.split("<br />").map((text, idx) => (
                  <span key={idx}>
                    {text}
                    {idx < hero.headline.split("<br />").length - 1 && <br />}
                  </span>
                ))}
              </h1>
              
              <p className="text-sm text-stone-600 leading-relaxed font-light max-w-[32rem]">
                {hero.sub}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center bg-stone-900 text-stone-50 font-bold uppercase tracking-widest px-10 py-5 rounded-2xl text-[10px] hover:bg-primary hover:shadow-lg hover:translate-y-[-1px] transition-all duration-300 text-center"
              >
                {hero.buttonStory}
              </a>
              <a
                href="#locations"
                className="inline-flex items-center justify-center border border-stone-200 bg-white hover:border-stone-400 rounded-2xl px-10 py-5 text-[10px] font-bold text-stone-800 uppercase tracking-widest transition-all duration-300 text-center"
              >
                {hero.buttonCall}
              </a>
            </div>
          </div>

          {/* Right Picture Column: High-End Overlapping Layered Deck */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[28rem] aspect-[4/4]">
              {/* Secondary offset decorative card */}
              <div className="absolute -left-6 -bottom-6 w-full h-full bg-[#FAF7F2] border border-stone-200/50 rounded-[2.5rem] pointer-events-none" />
              {/* Main picture card */}
              <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl shadow-stone-200/60">
                <Image
                  src={hero.image}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                  alt={`Care in ${cityLabel}`}
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
