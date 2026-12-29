import Link from "next/link";
import type { TopicRef } from "@/lib/wp/blog-loader";

/**
 * Small clickable chips for the blog_topic taxonomy terms attached to a post.
 * Each chip links to the per-brand /topics/<slug> archive route.
 *
 * `linkable={false}` renders as plain text spans (useful when nested inside a
 * surrounding <Link> like a post card, to avoid invalid <a> within <a>).
 */
export function TopicChips({
  topics,
  linkable = true,
  size = "sm",
}: {
  topics: TopicRef[];
  linkable?: boolean;
  size?: "xs" | "sm";
}) {
  if (topics.length === 0) return null;
  const padCls =
    size === "xs" ? "px-sm py-xs text-body-sm" : "px-md py-xs text-body-sm";

  return (
    <ul
      className="flex flex-wrap gap-xs items-center"
      aria-label="Topics"
    >
      {topics.map((t) => {
        const inner = (
          <span
            className={`inline-block rounded-full bg-surface-muted text-text-muted border border-border ${padCls} hover:bg-primary hover:text-primary-fg hover:border-primary transition-colors`}
          >
            {t.name}
          </span>
        );
        return (
          <li key={t.slug}>
            {linkable ? (
              <Link href={`/topics/${t.slug}`} className="no-underline">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}
