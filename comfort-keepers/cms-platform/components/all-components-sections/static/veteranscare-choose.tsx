import { Surface, Container, Heading, Text } from "@/components/primitives";
import type { LocationData } from "../types";

export function VeteransCareChoose({
  data
}: {
  data: LocationData;
}) {
  if (!data.choose) return null;

  return (
    <Surface pad="2xl" variant="default" className="bg-white py-16 md:py-24 border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12 items-start">
          <div className="border-l-4 border-[#B45F3E] pl-lg">
            <Heading level={2} size="xl" weight="bold" className="leading-tight text-stone-900 italic font-display">
              {data.choose.quote}
            </Heading>
          </div>
          <div className="space-y-md">
            <Heading level={3} size="md" weight="bold" className="text-stone-800">
              {data.choose.title}
            </Heading>
            <Text size="md" className="text-stone-600 leading-relaxed font-light">
              {data.choose.description}
            </Text>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
