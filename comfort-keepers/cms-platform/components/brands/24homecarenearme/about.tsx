import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";

const VALUES = [
  { icon: "Clock", label: "Always Available", desc: "Our lines are open 24/7, and we can often deploy a caregiver within hours of your call." },
  { icon: "ShieldCheck", label: "Fully Vetted", desc: "Every caregiver passes strict background checks, ensuring total peace of mind." },
  { icon: "Heart", label: "Compassionate Support", desc: "We provide urgent care with the same warmth and dedication as long-term care." },
];

export function TwentyFourHomeCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <section className="bg-[#0F172A] relative overflow-hidden">
        {/* Background purely for aesthetic depth */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>

        <Container size="md" padX="lg" className="relative z-10">
          <Stack direction="column" gap="lg" align="center" className="text-center py-16 md:py-32">
            <Heading level={1} size="xl" weight="bold" color="inverse" className="tracking-tight leading-none text-3xl sm:text-5xl lg:text-7xl">
              About {brand.displayName.replace(/\.com$/i, "")}
            </Heading>
            <Text size="lg" color="inverse" className="opacity-90 max-w-[42rem] mx-auto text-base md:text-2xl leading-relaxed">
              We exist to provide immediate, reliable, and high-quality care whenever families need it most.
            </Text>
            <Button
              variant="solid"
              size="lg"
              href="/#services"
              className="mt-8 bg-white text-[#0F172A] hover:bg-primary hover:text-white transition-all text-sm font-bold uppercase tracking-widest px-12 py-6 rounded-2xl shadow-2xl"
            >
              Explore Our Expertise
            </Button>
          </Stack>
        </Container>
      </section>

      <section className="p-8 md:p-24 bg-gray-50 border-y border-gray-100">
        <Container size="lg" padX="lg">
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Surface key={v.label} variant="default" pad="lg" radius="lg" border>
                <Stack direction="column" gap="sm">
                  <Icon name={v.icon} size="lg" color="primary" />
                  {/* h2: the page's only heading above this is the h1 hero. */}
                  <Heading level={2} size="sm" weight="bold">{v.label}</Heading>
                  <Text size="sm" color="muted">{v.desc}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Container>
      </section>
    </main>
  );
}
