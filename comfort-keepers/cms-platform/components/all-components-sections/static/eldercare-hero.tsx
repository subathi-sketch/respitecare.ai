import Link from "next/link";
import { Container, Stack, Text, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareHero({
  data,
  featuredPost,
}: {
  data: LocationData;
  featuredPost?: any;
}) {
  if (!data.hero) return null;

  const { kicker, headline, sub, buttonStory, buttonCall } = data.hero;

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center py-16 lg:py-24 overflow-hidden bg-gray-900">
      {/* Aesthetic Depth Elements */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-black/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {featuredPost?.heroImage?.sourceUrl ? (
          <Image
            src={featuredPost.heroImage.sourceUrl}
            alt=""
            fill
            priority
            className="object-cover opacity-20 mix-blend-overlay"
          />
        ) : null}
        {/* Subtle Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      </div>

      <Container size="lg" padX="lg" className="relative z-10">
        <div className="max-w-[56rem] mx-auto text-center space-y-10">
          <Stack direction="column" gap="md" align="center">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-2">
              <span className="flex h-2 w-2 rounded-full bg-white animate-pulse"></span>
              <Text size="xs" weight="bold" className="uppercase tracking-[0.3em] text-white">
                {kicker}
              </Text>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] tracking-tight break-words">
              {headline}
            </h1>

            <p className="text-white/90 text-base md:text-xl lg:text-2xl leading-relaxed max-w-[42rem] mx-auto">
              {sub}
            </p>
          </Stack>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="#services"
              className="w-full sm:w-auto px-8 py-4 sm:px-12 sm:py-5 bg-white text-[#99ad7a] rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-gray-50 transition-all shadow-2xl flex items-center justify-center"
            >
              {buttonStory}
            </Link>
            <Link
              href="#contact-form"
              className="w-full sm:w-auto px-8 py-4 sm:px-12 sm:py-5 bg-transparent text-white border border-white/40 rounded-full font-bold uppercase tracking-widest text-[11px] hover:bg-white/10 transition-all flex items-center justify-center"
            >
              {buttonCall}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
