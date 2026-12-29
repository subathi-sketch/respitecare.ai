import type { Brand } from "@/lib/tenant/resolve-brand";
import { googleFontsHref } from "@/lib/design/google-fonts";
import { selfHostedFontFamily } from "@/lib/design/self-hosted-fonts";

/**
 * Loads the brand's Google Fonts from CMS settings, so changing a font in
 * WordPress changes the site without a deploy.
 *
 * Families that ship with the app (`lib/design/self-hosted-fonts.ts`) are
 * skipped here: their `@font-face` is already in the app's own stylesheet and
 * their woff2 is same-origin, so no third-party origin — and no DNS+TLS
 * handshake for one — sits on the critical path. When a brand's fonts are all
 * self-hosted this component renders nothing at all.
 *
 * Anything else (a future brand's CMS font) keeps the off-critical-path Google
 * load below. A plain `<link rel="stylesheet" href="fonts.googleapis.com/…">`
 * is render-blocking, and it measured 780 ms of blocked render on one brand —
 * first paint (and the LCP image) waited on a third party. Instead:
 *
 *   preload it at high priority,  (so the request starts immediately)
 *   load it as a print stylesheet, (so it never blocks rendering)
 *   flip it to `all` once it lands. (inline script right below the link)
 *
 * Text paints in the fallback face immediately and swaps to the brand font when
 * it arrives, which is what `display=swap` already opted into.
 *
 * Deliberately NOT inlined into <head> at render time: a known @font-face holds
 * Chrome's first paint until the font settles, which measured ~1 s of extra
 * render delay whenever the font request was slow — the opposite of the goal.
 */
export function BrandFonts({ brand }: { brand: Brand }) {
  // Only the families that are not built into the app go to Google.
  const remaining = [brand.fonts.display, brand.fonts.body].filter(
    (family) => !selfHostedFontFamily(family)
  );
  const href = googleFontsHref(remaining);

  if (!href) return null;

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preload" as="style" href={href} />
      <link rel="stylesheet" href={href} media="print" data-brand-fonts="" />
      <script
        // Runs as soon as the link above is parsed: apply the stylesheet the
        // moment it finishes loading (or immediately, when it is already cached).
        dangerouslySetInnerHTML={{
          __html:
            '(function(){var l=document.querySelector("link[data-brand-fonts]");if(!l)return;var a=function(){l.media="all"};if(l.sheet){a()}else{l.addEventListener("load",a);setTimeout(a,3000)}})()',
        }}
      />
    </>
  );
}
