import { Surface, Container, Image } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionHeroProps {
  hero: LocationData["hero"];
  cityLabel: string;
}

export function SeniorCompanionHero({ hero, cityLabel }: SeniorCompanionHeroProps) {
  if (!hero) return null;

  return (
    <Surface pad="2xl" variant="default" className="relative overflow-hidden bg-white border-b border-stone-100 text-center">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(120%_120%_at_top,rgba(var(--brand-color-primary),0.02),transparent_60%)] pointer-events-none" />
      
      <Container size="md" padX="lg">
        <div className="flex flex-col items-center gap-4 lg:gap-8 py-6 lg:py-16 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#FAF9F5] border border-stone-200/60 rounded-full px-4.5 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>{hero.kicker}</span>
          </div>
          
          <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-stone-900 leading-[1.3] tracking-tight max-w-[42rem] mx-auto">
            {hero.headline.split("<br />").map((text, idx) => (
              <span key={idx}>
                {text}
                {idx < hero.headline.split("<br />").length - 1 && <br />}
              </span>
            ))}
          </h1>
          
          <p className="text-sm text-stone-600 leading-relaxed font-light max-w-[32rem] mx-auto">
            {hero.sub}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-[28rem] mx-auto">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center bg-stone-900 text-stone-50 font-bold uppercase tracking-widest px-10 py-5 rounded-2xl text-[10px] hover:bg-primary hover:shadow-lg hover:translate-y-[-1px] transition-all duration-300 text-center"
            >
              {hero.buttonStory}
            </a>
            <a
              href="#about-pillars"
              className="inline-flex items-center justify-center border border-stone-200 bg-white hover:border-stone-400 rounded-2xl px-10 py-5 text-[10px] font-bold text-stone-800 uppercase tracking-widest transition-all duration-300 text-center"
            >
              {hero.buttonCall}
            </a>
          </div>

          {/* Centered wide cinematic portrait element */}
          <div className="relative w-full max-w-[44rem] aspect-[16/9] mt-4 lg:mt-8">
            <div className="absolute -inset-4 bg-[#FAF7F2] rounded-[3rem] pointer-events-none border border-stone-200/50 shadow-inner" />
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl shadow-stone-200/60">
              <Image
                src={hero.image}
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
                alt={`Companion care in ${cityLabel}`}
                priority
              />
            </div>
            
            {/* Floating Stat card overlay */}
            <div className="absolute -right-4 -bottom-4 bg-white p-4.5 rounded-2xl border border-stone-200 shadow-xl flex items-center gap-3 max-w-[12rem] text-left pointer-events-none">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-[10px] font-black text-primary">100%</span>
              </div>
              <div>
                <span className="text-[9px] text-stone-400 font-bold uppercase block tracking-wider">Insured Care</span>
                <span className="text-[10px] font-bold text-stone-800">Local Specialists</span>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
