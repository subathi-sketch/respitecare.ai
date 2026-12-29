import {
  Surface,
  Stack,
  Heading,
  Text,
  Image,
  Button,
} from "@/components/primitives";
import type { AuthorRecord } from "@/lib/wp/blog-loader";

export function AuthorBioCard({ author }: { author: AuthorRecord }) {
  if (!author.bio && !author.role) return null;

  return (
    <Surface variant="muted" pad="lg" radius="lg" border>
      <Stack direction="row" gap="lg" align="start" wrap>
        {author.photo?.sourceUrl && (
          <Image
            src={author.photo.sourceUrl}
            alt={author.photo.altText || author.name}
            ratio="square"
            radius="full"
            className="w-20 h-20 flex-shrink-0"
          />
        )}
        <Stack direction="column" gap="sm" className="flex-1 min-w-0">
          <Stack direction="column" gap="xs">
            <Text size="xs" weight="bold" color="muted" className="uppercase tracking-widest">
              About the author
            </Text>
            <Heading level={3} size="md" weight="bold">
              {author.name}
              {author.credentials ? `, ${author.credentials}` : null}
            </Heading>
            {author.role && (
              <Text size="sm" color="muted">
                {author.role}
              </Text>
            )}
          </Stack>
          {author.bio && (
            <Text size="sm" color="text">
              {author.bio}
            </Text>
          )}
          {author.editorialUrl && (
            <Button variant="ghost" size="sm" href={author.editorialUrl}>
              View full bio
            </Button>
          )}
        </Stack>
      </Stack>
    </Surface>
  );
}
