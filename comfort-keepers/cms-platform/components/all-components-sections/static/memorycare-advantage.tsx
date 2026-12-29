import { Surface, Container, Stack, Heading, Text, Icon } from "@/components/primitives";
import type { LocationData } from "../types";

export function MemoryCareAdvantage({ data }: { data: LocationData }) {
  if (!data.cityAdvantage) return null;

  return (
    <Surface pad="2xl" variant="default" className="bg-slate-50">
      <Container size="lg" padX="lg" className="px-6 md:px-0">
        <Stack direction="column" gap="xl" align="center" className="mb-12 text-center">
          <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
            {data.cityAdvantage.kicker}
          </Text>
          <Heading level={2} size="lg" weight="bold" align="center" className="!text-xl sm:!text-2xl lg:!text-4xl text-slate-900 max-w-[36rem] mx-auto">
            {data.cityAdvantage.title}
          </Heading>
        </Stack>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.cityAdvantage.items.map((item, i) => (
            <Surface key={i} pad="xl" radius="2xl" border className="bg-white group hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
              <Stack direction="column" gap="lg">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Icon name={item.icon as any} size="md" className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <Stack direction="column" gap="sm">
                  <Heading level={3} size="sm" weight="bold" className="text-slate-900 group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </Heading>
                  <Text size="sm" className="text-slate-600 leading-relaxed font-light">
                    {item.desc}
                  </Text>
                </Stack>
              </Stack>
            </Surface>
          ))}
        </div>
      </Container>
    </Surface>
  );
}
