import { Surface, Container, Heading, Text, Button, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareHero({
  data,
  brand,
  location
}: {
  data: LocationData;
  brand: any;
  location?: any;
}) {
  return (
    <>
      {/* Cinematic Editorial Hero Section */}
      <div className="relative w-full h-[32rem] bg-stone-900 overflow-hidden">
        <Image
          src={data.hero.image}
          fill
          className="object-cover object-center opacity-45 select-none pointer-events-none"
          alt={`Senior Care in ${data.cityLabel}`}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />
      </div>

      {/* Floating Overlapping Hero Card */}
      <Container size="lg" padX="lg" className="relative z-20">
        <div className="-mt-44 mb-16 bg-white rounded-3xl p-xl lg:p-2xl shadow-2xl border border-stone-100 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-3 justify-center">
            <div className="w-8 h-[1px] bg-[#B45F3E]" />
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-[#B45F3E]">
              {data.hero.kicker}
            </Text>
            <div className="w-8 h-[1px] bg-[#B45F3E]" />
          </div>

          <Heading level={1} size="display" weight="bold" className="leading-[1.15] text-stone-900 tracking-tight">
            {data.hero.headline}
          </Heading>

          <Text size="lg" className="text-stone-600 max-w-[42rem] mx-auto leading-relaxed font-light">
            {data.hero.sub}
          </Text>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-md">
            <Button variant="solid" size="lg" radius="full" className="px-10 bg-[#B45F3E] hover:bg-[#964e32]" href="/handbooks">
              {data.hero.buttonStory}
            </Button>
            {brand.contactPhone && (
              <Button
                variant="outline"
                size="lg"
                radius="full"
                className="px-10 border-stone-200 text-stone-800 hover:bg-stone-50"
                href={`tel:${(location?.phone || brand.contactPhone).replace(/[^+0-9]/g, "")}`}
              >
                {data.hero.buttonCall}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}
