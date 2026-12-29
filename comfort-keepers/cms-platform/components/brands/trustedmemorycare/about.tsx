import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import { TrustedMemoryCareTheme } from "./theme";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Trusted Memory Care | Specialized Alzheimer's & Dementia Care",
  description: "Learn about our person-centered approach to memory care, our specialized training, and our commitment to supporting families navigating cognitive decline.",
};

const VALUES = [
  { icon: "Eye", label: "Specialized Training", desc: "Our team undergoes rigorous, ongoing education specifically focused on Alzheimer's and dementia care." },
  { icon: "User", label: "Person-Centered", desc: "We focus on what your loved one can do, celebrating their history, preferences, and personality." },
  { icon: "Heart", label: "Family Support", desc: "We don't just care for the individual; we provide resources, respite, and guidance for the entire family." },
];

export function TrustedMemoryCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <TrustedMemoryCareTheme />
      <Surface pad="2xl" variant="default">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl">
            <Heading level={1} size="xl" weight="bold">Understanding Memory Care</Heading>
            <Text size="lg" className="text-slate-600">We are a specialized team dedicated exclusively to improving the quality of life for families navigating cognitive decline.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl" variant="muted" className="border-y border-[var(--border)]">
        <Container size="lg" padX="lg">
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Stack key={v.label} direction="column" gap="sm">
                <Icon name={v.icon} size="lg" color="primary" />
                <Heading level={2} size="sm" weight="bold">{v.label}</Heading>
                <Text size="sm" className="text-slate-600">{v.desc}</Text>
              </Stack>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md" align="center" className="text-center">
            <Heading level={2} size="lg" weight="bold">Let us walk this journey with you.</Heading>
            <Button variant="solid" size="lg" href="/" className="mt-sm">Return to our homepage</Button>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
