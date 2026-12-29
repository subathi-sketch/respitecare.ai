import { Surface, Container, Grid, Stack, Heading, Text, Button, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function MemoryCareHero({ 
  data, 
  phone 
}: { 
  data: LocationData; 
  phone?: string | null;
}) {
  return (
    <Surface pad="2xl" variant="default" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-full bg-slate-50 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <Container size="lg" padX="lg" className="px-6 md:px-0">
        <Grid columns="2" gap="md" align="center" className="lg:!gap-2xl min-h-[35rem] relative z-10 py-12">
          <Stack direction="column" gap="md" className="lg:!gap-xl">
            <div className="space-y-4 lg:space-y-6">
              <div className="inline-flex items-start gap-4">
                <div className="w-12 h-[1px] bg-primary mt-2" />
                <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
                  {data.hero.kicker}
                </Text>
              </div>
              
              <Heading level={1} size="lg" weight="bold" className="!text-2xl sm:!text-3xl lg:!text-display leading-[1.1] tracking-tight">
                {data.hero.headline}
              </Heading>
              
              <Text size="md" color="muted" className="!text-sm sm:!text-base lg:!text-lg max-w-[32rem] leading-relaxed">
                {data.hero.sub}
              </Text>
            </div>

            <Stack direction="row" gap="md" wrap>
              <Button variant="solid" size="lg" radius="full" className="px-10" href="#contact-form">
                {data.hero.buttonStory}
              </Button>
              <Button variant="outline" size="lg" radius="full" className="px-10" href="/handbooks">
                {data.hero.buttonCall}
              </Button>
            </Stack>
          </Stack>

          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-1" />
            <div className="relative aspect-[4/5] lg:aspect-[4/4] rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] -rotate-1 transition-transform group-hover:rotate-0">
              <Image 
                src={data.hero.image} 
                fill 
                className="object-cover" 
                alt={`Memory care in ${data.cityLabel}`}
              />
            </div>
          </div>
        </Grid>
      </Container>
    </Surface>
  );
}
