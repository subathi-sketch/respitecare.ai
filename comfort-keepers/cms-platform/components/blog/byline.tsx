import { Stack, Text, Image } from "@/components/primitives";
import type { AuthorRecord } from "@/lib/wp/blog-loader";

export function Byline({
  author,
  reviewer,
  readTimeMinutes,
  lastUpdatedAt,
}: {
  author: AuthorRecord | null;
  reviewer: { name: string; role: string | null; credentials: string | null } | null;
  readTimeMinutes: number | null;
  lastUpdatedAt: string | null;
}) {
  const formattedDate = lastUpdatedAt
    ? new Date(lastUpdatedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <Stack direction="column" gap="sm">
      <Stack direction="row" gap="md" align="center" wrap>
        {author?.photo?.sourceUrl && (
          <Image
            src={author.photo.sourceUrl}
            alt={author.photo.altText || author.name}
            ratio="square"
            radius="full"
            className="w-12 h-12 flex-shrink-0"
          />
        )}
        <Stack direction="column" gap="xs">
          {author && (
            <Text size="md" weight="medium">
              {author.editorialUrl ? (
                <a href={author.editorialUrl} className="hover:text-primary transition-colors">
                  {author.name}
                  {author.credentials && `, ${author.credentials}`}
                </a>
              ) : (
                <>
                  {author.name}
                  {author.credentials && `, ${author.credentials}`}
                </>
              )}
            </Text>
          )}
          {author?.role && (
            <Text size="sm" color="muted">
              {author.role}
            </Text>
          )}
        </Stack>
      </Stack>

      {reviewer && (
        <Text size="sm" color="muted">
          Reviewed by{" "}
          <span className="text-text font-medium">
            {reviewer.name}
            {reviewer.credentials && `, ${reviewer.credentials}`}
          </span>
          {reviewer.role && ` — ${reviewer.role}`}
        </Text>
      )}

      <Stack direction="row" gap="sm" align="center" wrap>
        {readTimeMinutes && (
          <Text size="sm" color="muted">
            {readTimeMinutes} min read
          </Text>
        )}
        {readTimeMinutes && formattedDate && (
          <Text size="sm" color="muted">
            ·
          </Text>
        )}
        {formattedDate && (
          <Text size="sm" color="muted">
            Updated {formattedDate}
          </Text>
        )}
      </Stack>
    </Stack>
  );
}
