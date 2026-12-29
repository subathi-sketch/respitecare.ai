import { Surface, Container, Stack, Grid, Heading, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareTestimonials({
  testimonials,
  data
}: {
  testimonials: any[];
  data: LocationData;
}) {
  if (testimonials.length === 0) return null;

  return (
    <Surface pad="none" className="py-20 md:py-28" variant="muted">
      <Container size="lg" padX="lg">
        <div className="text-center max-w-[42rem] mx-auto mb-16 space-y-3">
          <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest">{data.testimonials?.kicker ?? "Testimonials"}</Text>
          <Heading level={2} size="lg" weight="bold" className="text-stone-900">{data.testimonials?.title ?? "What Families Say"}</Heading>
        </div>
        <Grid columns="2" gap="lg">
          {testimonials.slice(0, 4).map((t) => (
            <Surface key={t.databaseId} pad="xl" variant="default" radius="2xl" border className="bg-white shadow-sm border-stone-100 flex flex-col justify-between">
              <Stack direction="column" gap="md">
                <Text size="md" color="muted" className="italic leading-relaxed font-light">"{t.quote}"</Text>
                <Stack direction="row" gap="sm" className="items-center pt-md border-t border-stone-50">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">{t.authorName.charAt(0)}</div>
                  <Stack direction="column" gap="none">
                    <Text size="sm" weight="bold" className="text-stone-800">{t.authorName}</Text>
                    {t.authorRole && <Text size="xs" color="muted">{t.authorRole}</Text>}
                  </Stack>
                </Stack>
              </Stack>
            </Surface>
          ))}
        </Grid>
      </Container>
    </Surface>
  );
}
