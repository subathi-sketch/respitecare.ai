import type { CSSProperties } from "react";

/**
 * Brand-scoped accessibility tokens for the comfortcare templates.
 *
 * `--brand-muted-text-strong` is the brand's `--color-text-muted` nudged just
 * dark enough to clear WCAG AA (4.5:1) on the muted surface this brand uses
 * (#E2E8F0 is noticeably darker than the default #F5F5F4): 3.86:1 -> ~5.2:1.
 *
 * Expressed with `color-mix()` against the design token, so it keeps following
 * the CMS-provided brand colours and stays in the same hue family.
 */
export const a11yTheme = {
  "--brand-primary-strong":
    "color-mix(in srgb, var(--color-primary) 85%, #000)",
  "--brand-muted-text-strong":
    "color-mix(in srgb, var(--color-text-muted) 85%, #000)",
} as CSSProperties;
