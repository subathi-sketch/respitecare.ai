import { Surface, Container, Stack, Heading, Text, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function ComfortCareFaq({
  faqs,
  data
}: {
  faqs: any[];
  data: LocationData;
}) {
  if (faqs.length === 0) return null;

  return (
    <Surface variant="default" pad="2xl" className="py-20 md:py-28 bg-[#fafaf9] border-t border-stone-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Description (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary w-fit border border-primary/10">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest font-semibold">
                {data.faq.kicker ?? "Common Questions"}
              </Text>
            </div>
            <div className="space-y-4">
              <Heading level={2} size="xl" weight="bold" className="text-stone-900 tracking-tight leading-tight">
                {data.faq.title}
              </Heading>
              <Text size="md" className="text-stone-600 leading-relaxed font-light">
                {data.faq.description ?? "Have questions about senior care? Explore our frequently asked questions below for clear answers and helpful local insights."}
              </Text>
            </div>
            
            {/* Elegant Callout Card */}
            <Surface pad="lg" radius="2xl" className="bg-white border border-stone-200/60 shadow-sm mt-8">
              <Stack direction="row" gap="md" className="items-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Icon name="PhoneCall" size="md" />
                </div>
                <div>
                  <Text size="sm" weight="bold" className="text-stone-900 leading-none">
                    {data.faq.calloutTitle ?? "Still have questions?"}
                  </Text>
                  <Text size="xs" color="muted" className="mt-1">
                    {data.faq.calloutDesc ?? "Our support team is available to assist you 24/7."}
                  </Text>
                </div>
              </Stack>
            </Surface>
          </div>

          {/* Right Column: Interactive Details Accordion (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <Stack direction="column" gap="md" className="space-y-4">
              {faqs.map((faq, i) => (
                <Surface
                  key={faq.databaseId ?? i}
                  variant="default"
                  radius="2xl"
                  border
                  className="bg-white hover:border-primary hover:shadow-md transition-all duration-300 overflow-hidden"
                >
                  <details className="group">
                    <summary className="cursor-pointer list-none flex items-center justify-between p-6 gap-md select-none">
                      <Text size="md" weight="bold" className="text-stone-800 group-hover:text-primary transition-colors pr-4">
                        {faq.question}
                      </Text>
                      <div className="w-8 h-8 rounded-full bg-stone-50 group-hover:bg-primary/10 flex items-center justify-center text-stone-500 group-hover:text-primary transition-all flex-shrink-0">
                        <div className="transition-transform duration-300 group-open:rotate-180">
                          <Icon name="ChevronDown" size="sm" />
                        </div>
                      </div>
                    </summary>
                    <div className="px-6 pb-6 pt-0 border-t border-stone-50/50">
                      <Text size="md" className="text-stone-600 leading-relaxed font-light pt-4">
                        {faq.answer}
                      </Text>
                    </div>
                  </details>
                </Surface>
              ))}
            </Stack>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
