"use client";

import { useEffect, useState } from "react";
import { Stack, Text } from "@/components/primitives";
import type { TocEntry } from "@/lib/blog/toc";

export function TableOfContents({ toc }: { toc: TocEntry[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -40% 0px" } // Heading is active when in middle-top block (below sticky header)
    );

    toc.forEach((entry) => {
      const el = document.getElementById(entry.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [toc]);

  if (toc.length === 0) return null;

  return (
    <nav aria-label="On this page" className="lg:sticky lg:top-lg">
      <Stack direction="column" gap="sm">
        <Text size="xs" weight="bold" color="muted" className="uppercase tracking-widest">
          On this page
        </Text>
        <ul className="border-l border-border">
          {toc.map((entry) => {
            const isActive = activeId === entry.id;
            return (
              <li
                key={entry.id}
                className={entry.level === 3 ? "pl-md" : ""}
              >
                <a
                  href={`#${entry.id}`}
                  className={`block py-xs pl-md -ml-px border-l-2 transition-colors text-body-sm leading-snug ${isActive
                      ? "border-primary text-primary font-medium"
                      : "border-transparent hover:border-primary text-text-muted hover:text-primary"
                    }`}
                >
                  {entry.text}
                </a>
              </li>
            );
          })}
        </ul>
      </Stack>
    </nav>
  );
}
