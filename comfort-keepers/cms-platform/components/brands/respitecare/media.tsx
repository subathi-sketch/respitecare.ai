import { preload } from "react-dom";
import clsx from "clsx";

/**
 * Server-only responsive image for the respitecare brand templates.
 *
 * We deliberately do not import `next/image` here. Its module graph pulls the
 * client-side `<Image>` component into every page that imports it (~245 KB of
 * transfer, ~220 ms of script parse that never does anything after hydration).
 * The on-demand optimizer endpoint is used directly instead, so the markup gets
 * the same optimised `src`/`srcSet`/`sizes` with zero client JavaScript.
 *
 * The widths below are Next's default `images.deviceSizes` / `images.imageSizes`
 * (next.config.mjs does not override them), and `q=75` is the default quality,
 * so every generated URL is accepted by the optimizer.
 */
const WIDTHS = [384, 640, 750, 828, 1080, 1200, 1920];

const optimizedUrl = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

const srcSetFor = (src: string) =>
  WIDTHS.map((w) => `${optimizedUrl(src, w)} ${w}w`).join(", ");

export function BrandImage({
  src,
  sources,
  alt,
  sizes,
  priority = false,
  className,
  fill = true,
  width,
  height,
}: {
  src: string;
  /** Optional srcset for pre-sized static images. */
  sources?: string;
  alt: string;
  /** Describes the rendered width at each breakpoint. */
  sizes?: string;
  /** Above-the-fold LCP image: eager + high priority + preloaded. */
  priority?: boolean;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}) {
  const srcSet = sources ?? srcSetFor(src);
  const srcUrl = sources ? src : optimizedUrl(src, 1080);

  if (priority) {
    // React hoists this into <head>, so the LCP image is requested before the
    // browser has parsed the rest of the document.
    preload(srcUrl, {
      as: "image",
      fetchPriority: "high",
      imageSrcSet: srcSet,
      imageSizes: sizes,
    });
  }

  return (
    <img
      src={srcUrl}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      {...(fill
        ? {
            style: {
              position: "absolute",
              height: "100%",
              width: "100%",
              inset: 0,
              color: "transparent",
            } as const,
          }
        : { width, height })}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={clsx("object-cover", className)}
    />
  );
}
