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

const QUICK_LINKS = [
  { icon: "Lightbulb", label: "Identifying the right time", desc: "Spot signs that indicate it's time to consider senior living" },
  { icon: "MessageCircle", label: "Having the tough conversation", desc: "Learn ways to best start the tough conversation with an aging loved one" },
  { icon: "Clock", label: "Understanding senior living options", desc: "Compare different senior living community and care types with cost" },
  { icon: "Wallet", label: "Paying for senior living", desc: "Learn how to pay for care including using Veterans benefits, and more" },
  { icon: "Calculator", label: "Try our senior living cost calculator", desc: "Compare your loved one's current expenses to senior living prices in your area" },
  { icon: "HeartHandshake", label: "Planning for a smooth transition", desc: "Learn moving tips and tricks and find other caregiver resources" },
];

export function LocalhostHome(_props: BrandTemplateProps) {
  return (
    <main>
      {/* Hero */}
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg" align="center">
            <Heading level={1} size="display" weight="bold" align="center">
              Hello from the dev brand
            </Heading>
            <Text size="lg" color="muted" className="text-center w-full max-w-[42rem]">
              Pages are now Next.js TSX templates. Brand tokens (colors, fonts, spacing) still flow from WordPress.
            </Text>
            <Stack direction="row" gap="md" wrap>
              <Button variant="solid" size="lg" href="/about">
                About this brand
              </Button>
              <Button variant="outline" size="lg" href="#cards">
                See examples
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Surface>

      {/* Sidebar + cards */}
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="row" gap="xl" align="start" wrap>
            <Stack
              direction="column"
              gap="lg"
              className="w-full md:w-[20rem] md:flex-shrink-0"
            >
              <Heading level={2} size="display" weight="bold">
                Get the support you need every step of the way
              </Heading>
              <Stack direction="column" gap="md">
                <a href="#expert" className="group">
                  <Stack direction="row" gap="sm" align="center">
                    <Text size="md" weight="medium" color="primary">
                      Connect with a local expert
                    </Text>
                    <Icon
                      name="ChevronRight"
                      size="sm"
                      color="primary"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Stack>
                </a>
                <a href="#quiz" className="group">
                  <Stack direction="row" gap="sm" align="center">
                    <Text size="md" weight="medium" color="primary">
                      Take our free care quiz for personalized senior living advice
                    </Text>
                    <Icon
                      name="ChevronRight"
                      size="sm"
                      color="primary"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Stack>
                </a>
              </Stack>
            </Stack>

            <div id="cards" className="flex-1 min-w-0 w-full">
              <Stack direction="column" gap="md">
                <Grid columns="3" gap="md">
                  {QUICK_LINKS.map((card) => (
                    <Surface key={card.label} variant="muted" pad="lg" radius="md" className="h-full">
                      <Stack direction="column" gap="md">
                        <Icon name={card.icon} size="lg" color="primary" />
                        <Heading level={3} size="sm" weight="bold" color="primary">
                          {card.label}
                        </Heading>
                        <Text size="sm" color="muted">
                          {card.desc}
                        </Text>
                      </Stack>
                    </Surface>
                  ))}
                </Grid>
              </Stack>
            </div>
          </Stack>
        </Container>
      </Surface>

      {/* CTA Banner */}
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Surface variant="primary" pad="2xl" radius="lg">
            <Stack direction="column" gap="md" align="center">
              <Heading level={2} size="lg" weight="bold" align="center" color="inverse">
                Ready to onboard a new brand?
              </Heading>
              <Text size="md" color="inverse" className="text-center w-full max-w-[42rem]">
                Add a Brand record in WordPress and a TSX template under{" "}
                <code>components/brands/&lt;name&gt;/</code>. Done.
              </Text>
              <Button variant="outline" size="lg" href="/about">
                See how it works
              </Button>
            </Stack>
          </Surface>
        </Container>
      </Surface>
    </main>
  );
}
