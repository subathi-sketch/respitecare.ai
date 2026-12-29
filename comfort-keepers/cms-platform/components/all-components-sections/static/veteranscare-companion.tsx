import { Surface, Container, Stack, Grid, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareCompanion({
  data
}: {
  data: LocationData;
}) {
  if (!data.companionship) return null;

  return (
    <Surface pad="none" className="py-20 md:py-28" variant="default">
      <Container size="lg" padX="lg">
        <Grid columns="2" gap="2xl" className="items-center">
          <Stack direction="column" gap="md" className="space-y-6 max-w-[90%]">
            <div className="space-y-2">
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-[#B45F3E]">
                {data.companionship.kicker}
              </Text>
              <Heading level={2} size="xl" weight="bold" className="leading-tight text-stone-900">
                {data.companionship.title}
              </Heading>
            </div>
            <Text size="md" className="text-stone-600 leading-relaxed font-light">
              {data.companionship.description}
            </Text>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 pt-md border-t border-stone-100">
              {data.companionship.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-sm">
                  <div className="w-6 h-6 rounded-full bg-[#B45F3E]/10 flex items-center justify-center">
                    <Icon name="Check" size="sm" className="text-[#B45F3E]" />
                  </div>
                  <Text size="sm" weight="bold" className="text-stone-800">{item}</Text>
                </div>
              ))}
            </div>
          </Stack>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-stone-200 border border-stone-100/50 group">
            <Image
              src="/veteran-specific-care-services.webp"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              alt={data.companionship.title}
            />
          </div>
        </Grid>
      </Container>
    </Surface>
  );
}
