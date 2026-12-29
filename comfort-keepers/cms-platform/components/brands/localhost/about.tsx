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

const PILLARS = [
  {
    icon: "Palette",
    label: "Design tokens from CMS",
    desc: "Brand colors, fonts, spacing, button variants are stored in WordPress and applied as CSS variables at request time.",
  },
  {
    icon: "Layers",
    label: "Pages as code",
    desc: "Page layouts are TSX templates composed from primitives. Each brand gets its own template directory.",
  },
  {
    icon: "FileText",
    label: "Posts in CMS",
    desc: "Blog posts and brand-specific custom post types live in WordPress, where editorial volume actually happens.",
  },
];

export function LocalhostAbout(_props: BrandTemplateProps) {
  return (
    <main>
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg" align="center">
            <Heading level={1} size="xl" weight="bold" align="center">
              About the platform
            </Heading>
            <Text size="lg" color="muted" className="text-center w-full max-w-[42rem]">
              One Next.js app, many brands. Pages are templates, posts are content.
            </Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="xl">
        <Container size="md" padX="lg">
          <Stack direction="column" gap="md">
            <Text size="sm" color="primary" weight="medium" className="uppercase tracking-widest">
              Our approach
            </Text>
            <Heading level={2} size="lg" weight="bold">
              Pages as code, posts as data
            </Heading>
            <Text size="md" color="muted">
              Every brand has a small set of pages — a homepage, an about page, maybe a few more.
              Those don&apos;t change often, and the editorial overhead of CMS-driven page composition
              isn&apos;t worth the flexibility for that small surface.
            </Text>
            <Text size="md" color="muted">
              Posts are different. A brand publishes constantly, and content authoring is where
              editor time lives. So posts are CMS-driven, with brand-specific kinds and templates.
            </Text>
          </Stack>
        </Container>
      </Surface>

      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="lg">
            <Stack direction="column" gap="sm" align="center">
              <Heading level={2} size="lg" weight="bold" align="center">
                Three pillars
              </Heading>
              <Text size="md" color="muted" className="text-center w-full max-w-[42rem]">
                What lives where, and why.
              </Text>
            </Stack>
            <Grid columns="3" gap="md">
              {PILLARS.map((p) => (
                <Surface key={p.label} variant="muted" pad="lg" radius="md" border className="h-full">
                  <Stack direction="column" gap="sm">
                    <Icon name={p.icon} size="lg" color="primary" />
                    <Heading level={3} size="sm" weight="bold">
                      {p.label}
                    </Heading>
                    <Text size="sm" color="muted">
                      {p.desc}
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
                Want to onboard a new brand?
              </Heading>
              <Text size="md" color="inverse" className="text-center w-full max-w-[42rem]">
                Add a Brand record in WordPress, create a TSX template directory, register it.
              </Text>
              <Button variant="outline" size="lg" href="/">
                Back to home
              </Button>
            </Stack>
          </Surface>
        </Container>
      </Surface>
    </main>
  );
}
