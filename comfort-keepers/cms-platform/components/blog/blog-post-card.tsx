import Link from "next/link";
import { Surface, Stack, Heading, Text, Image } from "@/components/primitives";
import type { BlogPostSummary } from "@/lib/wp/blog-loader";
import { TopicChips } from "./topic-chips";

export function BlogPostCard({
  post,
  hrefBase,
  headingLevel = 3,
}: {
  post: BlogPostSummary;
  hrefBase: string;
  /** Card titles default to h3; callers that render cards under an h1 only pass 2. */
  headingLevel?: 2 | 3 | 4;
}) {
  const href = `${hrefBase.replace(/\/$/, "")}/${post.slug}`;
  return (
    <Link href={href} className="block group h-full">
      <Surface variant="default" radius="md" className="h-full overflow-hidden hover:shadow-md transition-shadow duration-300 border border-border">
        <div className="flex flex-col h-full">
          {post.heroImage?.sourceUrl ? (
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={post.heroImage.sourceUrl}
                alt={post.heroImage.altText || post.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="aspect-[16/10] bg-surface-muted flex items-center justify-center">
              <Text color="muted">No image</Text>
            </div>
          )}
          <Stack direction="column" gap="md" className="p-lg flex-1">
            <Heading level={headingLevel} size="sm" weight="bold" className="group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </Heading>
            {post.dek && (
              <Text size="sm" color="muted" className="line-clamp-2">
                {post.dek}
              </Text>
            )}
            <div className="mt-auto pt-sm">
              <Stack direction="row" gap="sm" align="center" className="pb-md">
                {post.author && (
                  <Text size="xs" weight="medium">
                    {post.author.name}
                  </Text>
                )}
                {post.readTimeMinutes && (
                  <Text size="xs" color="muted">
                    · {post.readTimeMinutes} min read
                  </Text>
                )}
              </Stack>
              <TopicChips topics={post.topics} linkable={false} size="xs" />
            </div>
          </Stack>
        </div>
      </Surface>
    </Link>
  );
}
