import { Surface, Container, Stack, Heading, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function MemoryCareFaq({ 
  faqs,
  data
}: { 
  faqs: any[];
  data: LocationData;
}) {
  return (
    <>
      {faqs.length > 0 && (
        <Surface variant="default" pad="2xl" className="bg-white py-10 md:py-16 lg:py-24">
          <Container size="lg" padX="lg" className="px-6 md:px-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

              {/* Left Column: Questions */}
              <div className="order-2 lg:order-1">
                <Stack direction="column" gap="sm">
                  {faqs.map((faq) => (
                    <Surface key={faq.databaseId} variant="default" radius="sm" border className="overflow-hidden group transition-all duration-500 hover:bg-[#F0F9FF] border-sky-100/50 hover:border-sky-200 cursor-default">
                      <div className="flex flex-col">
                        <div className="flex items-center justify-between py-5 px-6 gap-md relative">
                          {/* Active Accent Bar on Hover */}
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00A3C4] scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />

                          <Text size="sm" weight="medium" className="text-[#334155] group-hover:text-[#1A3A42] pl-2 transition-colors">
                            {faq.question}
                          </Text>
                          <div className="text-[#00A3C4] transition-transform duration-500 group-hover:rotate-180">
                            <Icon name="ChevronDown" size="sm" />
                          </div>
                        </div>

                        {/* Animated Answer Container on Hover */}
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                          <div className="overflow-hidden">
                            <div className="px-6 pb-6 pt-0 ml-3 border-l-2 border-gray-100/50">
                              <Text size="sm" className="text-slate-600 leading-relaxed">
                                {faq.answer}
                              </Text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Surface>
                  ))}
                </Stack>
              </div>

              {/* Right Column: Title & Image */}
              <div className="order-1 lg:order-2 lg:pl-12 flex justify-center">
                <Stack
                  direction="column"
                  gap="md"
                  align="center"
                  className="text-center w-full max-w-[520px]"
                >
                   {data.faq.kicker && (
                    <div className="inline-block border-y border-[#00A3C4] py-[2px]">
                      <Text
                        weight="bold"
                        className="uppercase tracking-[0.18em] text-[12px] leading-none"
                        style={{ color: "#00A3C4" }}
                      >
                        {data.faq.kicker}
                      </Text>
                    </div>
                  )}

                  {data.faq.headline && (
                    <Heading
                      level={1}
                      weight="bold"
                      className="
            text-[68px]
            leading-[0.95]
            tracking-tight
            text-black
            max-w-[520px]
          "
                    >
                      {data.faq.headline}
                      <span className="text-[#00A3C4]">.</span>
                    </Heading>
                  )}
                  {data.faq.description && (
                    <Text
                      className="
          text-[18px]
          leading-[1.25]
          text-slate-600
          font-medium
          max-w-[500px]
        "
                    >
                      {data.faq.description}
                    </Text>
                  )}

                  <div className="relative mt-4 w-full max-w-[380px]">
                    <Image
                      src="/assets/thinking_caregiver-removebg-preview.webp"
                      alt="Thinking caregiver"
                      className="w-full h-auto"
                    />
                  </div>
                </Stack>
              </div>

            </div>
          </Container>
        </Surface>
      )}
    </>
  );
}
