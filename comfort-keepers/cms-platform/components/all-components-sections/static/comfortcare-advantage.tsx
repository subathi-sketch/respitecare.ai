import { Surface, Container, Stack, Grid, Heading, Text, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareAdvantage({
  data
}: {
  data: LocationData;
}) {
  if (!data.cityAdvantage) return null;

  return (
    <Surface pad="2xl" className="py-16 md:py-24 bg-white border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="text-center max-w-[42rem] mx-auto mb-16 space-y-3">
          <Heading level={2} size="lg" weight="bold" className="text-stone-900">
            {data.cityAdvantage.title}
          </Heading>
          {data.cityAdvantage.description && (
            <Text size="md" color="muted">
              {data.cityAdvantage.description}
            </Text>
          )}
        </div>

        <Grid columns="3" gap="xl">
          {data.cityAdvantage.items.map((item, idx) => (
            <Surface key={idx} variant="default" pad="xl" radius="xl" border className="hover:border-primary transition-all duration-300">
              <Stack direction="column" gap="md" className="items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon name={item.icon} size="md" className="text-primary" />
                </div>
                <Heading level={3} size="sm" weight="bold">{item.title}</Heading>
                <Text size="sm" color="muted">{item.desc}</Text>
              </Stack>
            </Surface>
          ))}
        </Grid>
      </Container>
    </Surface>
  );
}
