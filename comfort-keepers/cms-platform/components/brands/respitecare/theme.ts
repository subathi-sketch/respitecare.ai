import type { CSSProperties } from "react";

/**
 * Brand-scoped accessibility tokens for the respitecare templates.
 *
 * Both values are the existing brand colours nudged just dark enough to clear
 * WCAG AA (4.5:1) when used as small text on the tinted surfaces these
 * templates use (`bg-primary/10`, `variant="muted"`, `bg-slate-100`):
 *
 *   --color-primary     on  primary/10       4.48:1  ->  ~5.7:1
 *   --color-text-muted  on  surface-muted    4.39:1  ->  ~5.0:1
 *
 * Because they are expressed with `color-mix()` against the design tokens, they
 * keep following a brand's own primary / text-muted overrides from the CMS and
 * stay in the same hue family, so the palette looks unchanged.
 */
export const a11yTheme = {
  "--brand-primary-strong":
    "color-mix(in srgb, var(--color-primary) 85%, #000)",
  "--brand-muted-text-strong":
    "color-mix(in srgb, var(--color-text-muted) 85%, #000)",
} as CSSProperties;
