import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Veterans Home Care | Our Mission & Values",
  description: "Dedicated to providing unparalleled in-home care and steadfast support to those who bravely served our nation. Discover our mission and the values that drive our care.",
};

const VALUES = [
  { icon: "ShieldCheck", label: "Honor & Respect", desc: "We treat every veteran with the profound respect they have earned through their service." },
  { icon: "Briefcase", label: "Benefit Navigation", desc: "We actively assist families in understanding and utilizing VA benefits for in-home care." },
  { icon: "Heart", label: "Dedicated Support", desc: "Our caregivers understand the unique challenges faced by veterans and their spouses." },
];

export function VeteransHomeCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <Surface pad="2xl" variant="primary" radius="none" className="border-b-[8px] border-[var(--primary-dark,var(--primary))]">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl">
            <Heading level={1} size="xl" weight="bold" color="inverse" className="md:text-display">Our Mission for Veterans</Heading>
            <Text size="lg" color="inverse" className="opacity-95 max-w-[40rem]">Providing unparalleled in-home care and steadfast support to those who bravely served our nation.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Grid columns={{ base: "1", md: "3" } as any} gap="lg">
            {VALUES.map((v) => (
              <Surface key={v.label} variant="muted" pad="lg" radius="md" className="h-full border border-stone-200/50 hover:border-primary/30 transition-colors">
                <Stack direction="column" gap="sm">
                  <Icon name={v.icon} size="lg" color="primary" />
                  <Heading level={2} size="sm" weight="bold" className="text-stone-900">{v.label}</Heading>
                  <Text size="sm" className="text-stone-600">{v.desc}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface pad="2xl" variant="muted">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md" align="center" className="text-center">
            <Heading level={2} size="lg" weight="bold">Speak With a Care Advisor</Heading>
            <Button variant="solid" size="lg" href="/contact" className="mt-sm">Contact Us Today</Button>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
