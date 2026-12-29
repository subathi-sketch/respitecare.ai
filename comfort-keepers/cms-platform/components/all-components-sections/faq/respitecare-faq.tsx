import { Surface, Container, Stack, Heading, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function RespiteCareFaq({ 
  faqs,
  data
}: { 
  faqs: any[];
  data: LocationData;
}) {
  if (faqs.length === 0) return null;

  return (
    <Surface variant="default" pad="2xl">
      <Container size="lg" padX="lg">
        <div className="max-w-[48rem] mx-auto w-full">
          <Stack direction="column" gap="xl">
            <Heading level={2} size="lg" weight="bold" align="center" className="border-b pb-md border-[var(--border)]">
              {data.faq.title}
            </Heading>
            <Stack direction="column" gap="sm">
              {faqs.map((faq) => (
                <Surface key={faq.databaseId} variant="muted" radius="md" border className="overflow-hidden">
                  <details className="group">
                    <summary className="cursor-pointer list-none flex items-center justify-between p-lg gap-md">
                      <Text size="md" weight="bold">{faq.question}</Text>
                      <span className="text-primary text-body-lg flex-shrink-0 transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="px-lg pb-lg">
                      <Text size="md" color="muted">{faq.answer}</Text>
                    </div>
                  </details>
                </Surface>
              ))}
            </Stack>
          </Stack>
        </div>
      </Container>
    </Surface>
  );
}
