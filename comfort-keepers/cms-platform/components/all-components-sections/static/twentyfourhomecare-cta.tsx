import Link from "next/link";
import { Container, Stack } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareCta({
  data,
}: {
  data: LocationData;
}) {
  if (!data.cta) return null;

  const { headline, buttonText, buttonHref } = data.cta;

  return (
    <section className="py-16 lg:py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-[#F8FAFC] -z-10"></div>
      <Container size="lg" padX="lg">
        <div className="bg-gray-900 rounded-[2.5rem] lg:rounded-[4rem] px-8 py-20 lg:p-32 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative background for CTA */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>

          <Stack direction="column" gap="xl" align="center" className="relative z-10">
            <h2 className="font-display font-black text-4xl md:text-7xl text-white tracking-tight leading-[0.95] max-w-[56rem]">
              {headline}
            </h2>
            <div className="flex justify-center pt-8">
              <Link
                href={buttonHref}
                className="px-12 py-6 bg-white text-gray-900 rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary hover:text-white transition-all shadow-xl"
              >
                {buttonText}
              </Link>
            </div>
          </Stack>
        </div>
      </Container>
    </section>
  );
}
