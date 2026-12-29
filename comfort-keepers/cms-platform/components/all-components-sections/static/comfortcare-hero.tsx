import { Surface, Container, Stack, Grid, Heading, Text, Button, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareHero({
  data,
  brand
}: {
  data: LocationData;
  brand: any;
}) {
  return (
    <Surface pad="none" className="py-20 md:py-32 bg-gradient-to-br from-slate-50 via-white to-sky-50/20 relative overflow-hidden border-b border-stone-100" variant="muted">
      {/* Decorative background shape */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-slate-50/50 rounded-l-[120px] hidden lg:block pointer-events-none" />
      <Container size="lg" padX="lg" className="relative z-10">
        <Grid columns="2" gap="2xl" className="items-center">
          <Stack direction="column" gap="lg" className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary w-fit border border-primary/10">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest font-semibold">{data.hero.kicker}</Text>
            </div>
            
            <div className="space-y-4">
              <Heading level={1} size="display" weight="bold" className="leading-[1.1] text-stone-900 tracking-tight font-display">
                {data.hero.headline.split("for your family")[0]}
                <br />
                <span className="text-primary italic font-serif">for your family</span>
                {data.hero.headline.split("for your family")[1]}
              </Heading>
              <Text size="lg" className="text-stone-600 leading-relaxed max-w-[34rem] font-light">
                {data.hero.sub}
              </Text>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Button variant="solid" size="lg" radius="md" href="/contact">
                {data.hero.buttonStory}
              </Button>
              {brand.contactPhone && (
                <Button variant="outline" size="lg" radius="md" href={"tel:" + brand.contactPhone.replace(/\D/g, "")}>
                  {data.hero.buttonCall}
                </Button>
              )}
            </div>
          </Stack>

          <div className="relative">
            {/* Main Image Card with overlapping floating stats card */}
            <div className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border border-stone-100 bg-stone-50 group">
              <Image
                src={data.hero.image}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                alt={`Care in ${data.cityLabel}`}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/20 via-transparent to-transparent" />
            </div>
            
            {/* Floating review card */}
            <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-stone-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 font-bold text-sm">
                {data.hero.reviewRating ?? "5.0 ★"}
              </div>
              <div>
                <Text size="xs" weight="bold" className="text-stone-900 leading-none">
                  {data.hero.reviewTitle ?? "Top Rated Local Care"}
                </Text>
                <Text size="xs" className="text-stone-500 mt-1 leading-none">
                  {data.hero.reviewSubtitle ?? "Verified Caregivers"}
                </Text>
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </Surface>
  );
}
