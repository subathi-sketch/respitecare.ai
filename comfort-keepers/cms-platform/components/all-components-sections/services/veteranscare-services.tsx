import { Surface, Container, Stack, Heading, Text, Button, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareServices({
  services,
  data
}: {
  services: any[];
  data: LocationData;
}) {
  if (services.length === 0) return null;

  return (
    <Surface pad="none" className="py-20 md:py-28 bg-stone-50/50 border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-[20rem_1fr] gap-16 items-start">
          <Stack direction="column" gap="md" className="lg:sticky lg:top-8">
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-[#B45F3E]">
              {data.services?.kicker ?? "Support Options"}
            </Text>
            <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight">
              {data.services?.title ?? "Ways we can help"}
            </Heading>
            {data.services?.description && (
              <Text size="sm" className="text-stone-500 leading-relaxed">
                {data.services.description}
              </Text>
            )}
          </Stack>

          <div className="space-y-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              {services.map((s) => (
                <Surface key={s.databaseId} pad="xl" variant="default" radius="2xl" className="bg-white border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <Stack direction="column" gap="md">
                    {s.icon && (
                      <div className="w-12 h-12 rounded-2xl bg-[#B45F3E]/10 flex items-center justify-center">
                        <Icon name={s.icon} size="sm" className="text-[#B45F3E]" />
                      </div>
                    )}
                    <Stack direction="column" gap="xs">
                      <Text size="md" weight="bold" className="text-stone-900">{s.title}</Text>
                      {s.summary && <Text size="sm" className="text-stone-600 leading-relaxed font-light">{s.summary}</Text>}
                    </Stack>
                  </Stack>
                </Surface>
              ))}
            </div>

            <Surface variant="default" pad="xl" radius="2xl" className="bg-white border border-stone-100/80 shadow-sm mt-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-xl">
                <Stack direction="column" gap="sm" className="max-w-[36rem]">
                  <Heading level={3} size="sm" weight="bold" className="text-stone-900">
                    {data.services?.calloutTitle ?? "Need urgent help?"}
                  </Heading>
                  <Text size="sm" className="text-stone-600 leading-relaxed font-light">
                    {data.services?.calloutDesc ?? "Our coordination team is available to discuss your family's needs and find the right fit."}
                  </Text>
                </Stack>
                <Button variant="solid" size="md" radius="full" className="px-8 flex-shrink-0 bg-[#B45F3E] hover:bg-[#964e32]" href="/contact">
                  {data.services?.calloutButtonText ?? "Contact us today"}
                </Button>
              </div>
            </Surface>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
