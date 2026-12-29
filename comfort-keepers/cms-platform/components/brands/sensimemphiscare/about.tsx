import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Sensi Memphis Care | Mission & Local Care Approach",
  description: "Discover our mission to blend local Memphis care with modern safety technology, supporting family caregivers with the rest they deserve.",
};

const VALUES = [
  { icon: "MapPin", label: "Locally Rooted", desc: "We are proudly based in Memphis, employing caregivers who know and love this community." },
  { icon: "Cpu", label: "Smart Technology", desc: "We integrate non-invasive smart sensors to ensure safety without compromising privacy." },
  { icon: "Heart", label: "Genuine Connection", desc: "Technology supports our care, but human connection is what truly drives us." },
];

export function SensiMemphisCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <Surface pad="2xl" variant="muted">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl">
            <Heading level={1} size="xl" weight="bold">About {brand.displayName}</Heading>
            <Text size="lg" className="text-slate-600">Blending the warmth of local Memphis caregivers with the safety of modern smart-home technology.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Heading level={2} size="lg" weight="bold" align="center" className="mb-xl">Our Approach</Heading>
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Surface key={v.label} variant="default" pad="lg" radius="lg" border className="text-center shadow-sm">
                <Stack direction="column" gap="sm" align="center">
                  <div className="p-md rounded-full bg-[var(--surface-muted)]"><Icon name={v.icon} size="lg" color="primary" /></div>
                  <Heading level={3} size="sm" weight="bold">{v.label}</Heading>
                  <Text size="sm" className="text-slate-600">{v.desc}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Container>
      </Surface>
    </main>
  );
}
