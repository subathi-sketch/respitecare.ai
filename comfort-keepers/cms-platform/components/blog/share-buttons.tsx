"use client";

import { Stack, Button } from "@/components/primitives";
import { useState } from "react";

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;

  return (
    <Stack direction="row" gap="sm" wrap>
      <Button variant="outline" size="sm" href={xUrl}>
        Share on X
      </Button>
      <Button variant="outline" size="sm" href={liUrl}>
        Share on LinkedIn
      </Button>
      <Button variant="ghost" size="sm" onClick={onCopy}>
        {copied ? "Copied!" : "Copy link"}
      </Button>
    </Stack>
  );
}
