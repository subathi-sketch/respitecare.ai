import { Surface, Container, Stack, Grid, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareCompanionship({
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
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-primary">
                {data.companionship.kicker}
              </Text>
              <Heading level={2} size="xl" weight="bold" className="leading-tight text-stone-900">
                {data.companionship.title}
              </Heading>
            </div>
            <Text size="md" color="muted" className="leading-relaxed">
              {data.companionship.description}
            </Text>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 pt-md border-t border-stone-100">
              {data.companionship.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-sm">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon name="Check" size="sm" color="primary" />
                  </div>
                  <Text size="sm" weight="bold" className="text-stone-800">{item}</Text>
                </div>
              ))}
            </div>
          </Stack>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-stone-200 border border-stone-100/50 group">
            <Image
              src="/companionship-care.webp"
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
