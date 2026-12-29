import { Surface, Container, Stack, Heading, Text, Button, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function MemoryCareStory({ data }: { data: LocationData }) {
  if (!data.localStory) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-y border-slate-100">
      <Container size="lg" padX="lg" className="px-6 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/3] max-h-[500px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src={data.localStory.image}
              alt={`Our local ${data.cityLabel} memory care team`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          <Stack direction="column" gap="lg">
            <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
              {data.localStory.kicker}
            </Text>
            <Heading level={2} size="lg" weight="bold" className="!text-xl sm:!text-2xl lg:!text-4xl text-slate-900 leading-tight">
              {data.localStory.title}
            </Heading>
            <Text size="md" className="!text-sm sm:!text-base lg:!text-lg text-slate-600 leading-relaxed font-light">
              {data.localStory.description}
            </Text>
            <Button variant="solid" size="md" radius="full" className="self-start px-8" href="#contact-form">
              {data.localStory.buttonText}
            </Button>
          </Stack>
        </div>
      </Container>
    </Surface>
  );
}
