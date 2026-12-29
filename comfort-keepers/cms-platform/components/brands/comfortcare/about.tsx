import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";
import { a11yTheme } from "./theme";

export const metadata: Metadata = {
  title: "About Comfort Care | Our Mission & Core Values",
  description: "Learn about how Comfort Care provides specialized palliative and in-home support with compassion and expertise.",
};

const VALUES = [
  { icon: "Heart", label: "Compassion First", desc: "Every care plan starts with understanding the unique emotional and physical needs of your family." },
  { icon: "ShieldCheck", label: "Trusted Professionals", desc: "Our caregivers are rigorously vetted, highly trained, and deeply committed to senior well-being." },
  { icon: "Home", label: "Aging in Place", desc: "We believe the best place to age is wherever you call home, surrounded by the things you love." },
];

export function ComfortCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main style={a11yTheme}>
      <Surface variant="muted" className="py-12 md:py-24">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl">
            <Heading level={1} size="xl" weight="bold">About {brand.displayName}</Heading>
            <Text size="lg" color="muted" style={{ color: "var(--brand-muted-text-strong)" }}>We are dedicated to providing the highest standard of in-home care, ensuring comfort, dignity, and independence for every family we serve.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface className="py-12 md:py-24">
        <Container size="lg" padX="lg">
          <Heading level={2} size="lg" weight="bold" align="center" className="mb-xl">Our Core Values</Heading>
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Surface key={v.label} variant="default" pad="lg" radius="lg" border>
                <Stack direction="column" gap="sm">
                  <Icon name={v.icon} size="lg" color="primary" />
                  <Heading level={3} size="sm" weight="bold">{v.label}</Heading>
                  <Text size="sm" color="muted">{v.desc}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface className="py-12 md:py-24">
        <Container size="md" padX="lg">
          <Surface variant="primary" radius="lg" className="p-6 md:p-12 lg:p-2xl">
            <Stack direction="column" gap="md" align="center" className="text-center">
              <Heading level={2} size="lg" weight="bold" color="inverse">Ready to learn more?</Heading>
              <Text size="md" color="inverse" className="opacity-90">Our care team is ready to answer your questions.</Text>
              <Button variant="solid" size="lg" href="/contact" className="mt-sm bg-[var(--surface)] text-[var(--text)]">Contact Us Today</Button>
            </Stack>
          </Surface>
        </Container>
      </Surface>
    </main>
  );
}
