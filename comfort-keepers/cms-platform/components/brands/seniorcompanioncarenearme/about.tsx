import { Surface, Container, Stack, Grid, Heading, Text, Button, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Senior Companion Care | Meaningful Connection & Joy",
  description: "Learn about our mission to elevate the lives of seniors through professional companionship, joyful interactions, and active engagement.",
};

const VALUES = [
  { icon: "Smile", label: "Joyful Interactions", desc: "We focus on bringing joy and positivity into the daily lives of seniors." },
  { icon: "Users", label: "Meaningful Connection", desc: "Our companions are carefully matched based on shared interests and personalities." },
  { icon: "Heart", label: "Active Engagement", desc: "We encourage hobbies, conversation, and gentle activities to keep minds sharp." },
];

export function SeniorCompanionCareAbout({ brand }: BrandTemplateProps) {
  return (
    <main>
      <Surface pad="2xl" variant="default">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="lg" align="center" className="text-center py-xl">
            <Heading level={1} size="xl" weight="bold">The Importance of Companionship</Heading>
            <Text size="lg" color="muted">We believe that human connection is just as vital to a senior's well-being as physical health and safety.</Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl" variant="primary" radius="none">
        <Container size="lg" padX="lg">
          <Grid columns="3" gap="lg">
            {VALUES.map((v) => (
              <Surface key={v.label} variant="default" pad="lg" radius="lg">
                <Stack direction="column" gap="sm">
                  <Icon name={v.icon} size="lg" color="primary" />
                  <Heading level={2} size="sm" weight="bold">{v.label}</Heading>
                  <Text size="sm" className="text-slate-600">{v.desc}</Text>
                </Stack>
              </Surface>
            ))}
          </Grid>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md" align="center" className="text-center">
            <Heading level={2} size="lg" weight="bold">Find the Perfect Companion</Heading>
            <Button variant="solid" size="lg" href="/" className="mt-sm rounded-full px-xl">Return to our homepage</Button>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
