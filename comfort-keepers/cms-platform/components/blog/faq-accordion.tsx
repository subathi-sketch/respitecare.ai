import { Surface, Stack, Heading, Text } from "@/components/primitives";

export type Faq = { question: string; answer: string };

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <Stack direction="column" gap="lg">
      <Heading level={2} size="lg" weight="bold">
        Frequently asked questions
      </Heading>
      <Stack direction="column" gap="sm">
        {faqs.map((faq, i) => (
          <Surface
            key={i}
            variant="muted"
            radius="md"
            border
            className="overflow-hidden"
          >
            <details className="group">
              <summary className="cursor-pointer list-none flex items-center justify-between p-lg gap-md">
                <Text size="md" weight="bold">
                  {faq.question}
                </Text>
                <span className="text-primary text-body-lg flex-shrink-0 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="px-lg pb-lg">
                <Text size="md" color="muted">
                  {faq.answer}
                </Text>
              </div>
            </details>
          </Surface>
        ))}
      </Stack>
    </Stack>
  );
}
