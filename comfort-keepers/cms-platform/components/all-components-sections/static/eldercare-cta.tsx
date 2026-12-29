import Link from "next/link";
import { Container } from "@/components/primitives";
import type { LocationData } from "../types";

export function ElderCareCta({
  data,
}: {
  data: LocationData;
}) {
  if (!data.cta) return null;

  const { headline, buttonText, buttonHref } = data.cta;

  return (
    <section className="py-16 bg-[#DCCCAC] relative">
      <div className="absolute top-0 right-0 w-full h-full opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
      <Container size="lg" padX="lg">
        <div className="max-w-[48rem] mx-auto text-center space-y-12">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-gray-900 tracking-tight leading-none mb-6 break-words">
            {headline}
          </h2>
          <div className="flex justify-center pt-8">
            <Link
              href={buttonHref}
              className="px-16 py-6 bg-[#99ad7a] text-white rounded-full font-bold uppercase tracking-widest text-[11px] shadow-2xl hover:bg-[#99ad7a]/90 hover:scale-105 transition-transform flex items-center justify-center"
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
