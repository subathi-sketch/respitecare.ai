import { Surface, Container, Stack, Heading, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareFaq({
  faqs,
  data
}: {
  faqs: any[];
  data: LocationData;
}) {
  if (faqs.length === 0) return null;

  return (
    <Surface variant="default" pad="none" className="py-20 md:py-28 border-t border-stone-100 bg-stone-50/50">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-16 items-start">
          <div className="space-y-4 lg:sticky lg:top-8">
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-[#B45F3E]">
              {data.faq.kicker ?? "FAQ"}
            </Text>
            <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight">
              {data.faq.title}
            </Heading>
            {data.faq.description && (
              <Text size="sm" className="text-stone-500 leading-relaxed font-light">
                {data.faq.description}
              </Text>
            )}
          </div>

          <Stack direction="column" gap="sm" className="space-y-4">
            {faqs.map((faq, i) => (
              <Surface key={faq.databaseId ?? i} variant="default" radius="2xl" className="bg-white border border-stone-100 shadow-sm overflow-hidden">
                <details className="group">
                  <summary className="cursor-pointer list-none flex items-center justify-between p-lg gap-md hover:bg-stone-50 transition-colors">
                    <Text size="md" weight="bold" className="text-stone-800">{faq.question}</Text>
                    <span className="text-[#B45F3E] font-light text-2xl flex-shrink-0 transition-transform group-open:rotate-45 leading-none">+</span>
                  </summary>
                  <div className="px-lg pb-lg border-t border-stone-50 pt-lg bg-stone-50/20">
                    <Text size="md" className="text-stone-600 leading-relaxed font-light">{faq.answer}</Text>
                  </div>
                </details>
              </Surface>
            ))}
          </Stack>
        </div>
      </Container>
    </Surface>
  );
}
