import { Surface, Container, Stack, Grid, Heading, Text, Icon } from "@/components/primitives";
import type { LocationData } from "../types";
import { resolveServiceIcon } from "@/lib/brands/icons";

export function ComfortCareServices({
  services,
  data
}: {
  services: any[];
  data: LocationData;
}) {
  if (services.length === 0) return null;

  return (
    <Surface pad="none" variant="default" className="py-20 md:py-28 bg-white border-t border-b border-stone-100">
      <Container size="lg" padX="lg">
        <Stack direction="column" gap="2xl" className="w-full">
          <div className="text-center space-y-3">
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">{data.services?.kicker ?? "Our Offerings"}</Text>
            <Heading level={2} size="lg" weight="bold">{data.services?.title ?? "How We Can Help"}</Heading>
          </div>
          <Grid columns="3" gap="lg">
            {services.map((s) => (
              <Surface key={s.databaseId} pad="lg" variant="default" radius="xl" border className="hover:border-primary hover:shadow-lg transition-all duration-300 flex flex-col bg-white">
                <Stack direction="column" gap="md" className="p-sm">
                  {s.icon && (
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon name={resolveServiceIcon(s.title, s.icon) as any} size="sm" className="text-primary" />
                    </div>
                  )}
                  <Heading level={3} size="sm" weight="bold" className="text-stone-800">{s.title}</Heading>
                  <Text size="sm" color="muted" className="leading-relaxed font-light">{s.summary}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Stack>
      </Container>
    </Surface>
  );
}
