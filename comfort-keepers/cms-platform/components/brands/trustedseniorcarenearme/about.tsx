import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Trusted Senior Care | Our Commitment to Bespoke Support",
  description: "Learn about our uncompromised standards of care, rooted in trust, premium quality, and genuine empathy for seniors and their families.",
};

const VALUES = [
  { icon: "ShieldCheck", label: "Unwavering Trust", desc: "Trust is earned through transparency, reliability, and an uncompromising standard of care." },
  { icon: "Star", label: "Premium Quality", desc: "We provide an elevated care experience, ensuring every detail of daily life is supported." },
  { icon: "Heart", label: "Genuine Empathy", desc: "Our approach is rooted in profound empathy for both the senior and their family." },
];

export function TrustedSeniorCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <Surface pad="2xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl border-b border-[var(--border)]">
            <Heading level={1} size="xl" weight="bold" className="font-serif">About Trusted Senior Care</Heading>
            <Text size="lg" className="text-stone-600">Setting the gold standard in bespoke, compassionate in-home care for discerning families.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl" variant="muted">
        <Container size="lg" padX="lg">
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Stack key={v.label} direction="column" gap="sm">
                <Icon name={v.icon} size="lg" color="primary" />
                <Heading level={2} size="sm" weight="bold" className="font-serif">{v.label}</Heading>
                <Text size="sm" className="text-stone-600">{v.desc}</Text>
              </Stack>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md" align="center" className="text-center">
            <Heading level={2} size="lg" weight="bold" className="font-serif">Experience the Difference</Heading>
            <Button variant="solid" size="lg" href="/" className="mt-sm">Return to our homepage</Button>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
