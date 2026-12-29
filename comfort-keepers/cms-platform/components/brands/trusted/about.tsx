import {
  Surface,
  Container,
  Stack,
  Grid,
  Heading,
  Text,
  Button,
  Icon,
} from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";

const VALUES = [
  {
    icon: "Heart",
    label: "Real consistency",
    desc: "We match the same caregiver to the same family whenever possible. The familiarity is half the value.",
  },
  {
    icon: "ShieldCheck",
    label: "Carefully vetted",
    desc: "Every caregiver is background-checked, reference-checked, and trained before they ever set foot in your home.",
  },
  {
    icon: "Compass",
    label: "Honest about fit",
    desc: "If our service isn't right for your situation, we'll say so and point you toward what actually is.",
  },
];

export function TrustedAbout({ brand, location }: BrandTemplateProps) {
  const city = location?.addressLocality || location?.city.split(",")[0] || null;
  return (
    <main>
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg" align="center">
            <Heading level={1} size="xl" weight="bold" align="center">
              About {brand.displayName}
            </Heading>
            <Text size="lg" color="muted" className="text-center w-full max-w-[42rem]">
              {brand.tagline || "Compassionate in-home care for older adults and the families who love them."}
            </Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md">
            <Text
              size="sm"
              color="primary"
              weight="medium"
              className="uppercase tracking-widest"
            >
              Why we&apos;re here
            </Text>
            <Heading level={2} size="lg" weight="bold">
              Most families don&apos;t want to leave home. We help them stay.
            </Heading>
            <Text size="md" color="muted">
              The first call most families make to us is the hardest one. Something
              has changed — a fall, a hospitalization, a slow-burn worry that
              someone they love isn&apos;t safe alone anymore. We&apos;ve been there
              with hundreds of {city ? `${city}-area ` : ""}families since.
            </Text>
            <Text size="md" color="muted">
              We don&apos;t sell hours. We design care plans that fit a real life — a
              few mornings a week to help with showers, an overnight on weekends so
              you can sleep, or full days during recovery from surgery. Then we
              adjust as life changes.
            </Text>
          </Stack>
        </Container>
      </Surface>

      <Surface variant="muted" pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg">
            <Stack direction="column" gap="sm" align="center">
              <Heading level={2} size="lg" weight="bold" align="center">
                How we work
              </Heading>
            </Stack>
            <Grid columns="3" gap="md">
              {VALUES.map((v) => (
                <Surface
                  key={v.label}
                  variant="default"
                  pad="lg"
                  radius="md"
                  border
                  className="h-full"
                >
                  <Stack direction="column" gap="sm">
                    <Icon name={v.icon} size="lg" color="primary" />
                    <Heading level={3} size="sm" weight="bold">
                      {v.label}
                    </Heading>
                    <Text size="sm" color="muted">
                      {v.desc}
                    </Text>
                  </Stack>
                </Surface>
              ))}
            </Grid>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Surface variant="primary" pad="2xl" radius="lg">
            <Stack direction="column" gap="md" align="center">
              <Heading level={2} size="lg" weight="bold" align="center" color="inverse">
                Ready when you are
              </Heading>
              <Text size="md" color="inverse" className="text-center w-full max-w-[42rem]">
                Start with a free in-home assessment. We&apos;ll listen first and
                tell you what we&apos;d recommend — even if it&apos;s not us.
              </Text>
              <Button variant="outline" size="lg" href="/contact">
                Request an assessment
              </Button>
            </Stack>
          </Surface>
        </Container>
      </Surface>
    </main>
  );
}
