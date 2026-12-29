import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import { ElderCareAccessiblePalette } from "./palette";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Our Elder Care | Specialized Medically-Informed Support",
  description: "Learn about our approach to elder care, prioritizing dignity, clinical excellence, and holistic well-being for seniors aging at home.",
};

const VALUES = [
  { icon: "ShieldCheck", label: "Clinical Excellence", desc: "Our care protocols are developed and overseen by experienced nursing professionals." },
  { icon: "User", label: "Dignity First", desc: "We prioritize the autonomy and dignity of every senior in our care." },
  { icon: "Heart", label: "Holistic Approach", desc: "We support physical, emotional, and social well-being through comprehensive care plans." },
];

export function ElderCareServicesAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <ElderCareAccessiblePalette />
      <section className="bg-primary relative overflow-hidden">
        {/* Background purely for aesthetic depth. Kept dark-tinted (not
            white-tinted) so white body copy keeps its AA contrast over it. */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full blur-[100px]"></div>

        <Container size="lg" padX="lg" className="relative z-10 w-full flex flex-col items-center">
          <Stack direction="column" gap="lg" align="center" className="w-full text-center py-16 md:py-24 items-center mx-auto">
            <Heading level={1} size="xl" weight="bold" color="inverse" align="center" className="w-full tracking-tight leading-none text-4xl sm:text-5xl lg:text-7xl break-words">
              About Our Elder Care Services
            </Heading>
            <Text size="lg" color="inverse" className="w-full text-center max-w-[42rem] mx-auto text-base md:text-xl leading-relaxed mt-2">
              We deliver professional, medically-informed support designed to help seniors thrive independently at home.
            </Text>
          </Stack>
        </Container>
      </section>

      <Surface pad="none" className="py-12 md:py-24">
        <Container size="lg" padX="lg">
          <Grid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" gap="lg">
            {VALUES.map((v) => (
              <Stack key={v.label} direction="column" gap="sm">
                <Icon name={v.icon} size="lg" color="primary" />
                <Heading level={2} size="sm" weight="bold" className="text-xl md:text-2xl break-words">{v.label}</Heading>
                <Text size="sm" color="muted">{v.desc}</Text>
              </Stack>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface pad="none" variant="muted" className="py-12 md:py-24">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md" align="center" className="text-center">
            <Heading level={2} size="lg" weight="bold" className="text-2xl md:text-4xl lg:text-5xl break-words">Learn More About Our Capabilities</Heading>
            <Button variant="solid" size="lg" href="/#resources" className="mt-sm">Explore Resources</Button>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
