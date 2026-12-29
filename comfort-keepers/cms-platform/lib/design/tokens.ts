import type { Brand } from "../tenant/resolve-brand";
import { ensureContrast } from "./contrast";
import { RESPITE_CARE_DOMAIN } from "../brands/respitecare";

const px = (v: number | null | undefined) => (v == null ? null : `${v}px`);

/**
 * `--brand-font-*` stacks that override the CMS family name, keyed by role. See
 * `lib/design/self-hosted-fonts.ts`: a self-hosted family cannot be spelled by
 * the CMS string alone (names are stored lowercased, and the stack has to carry
 * the metric-adjusted fallback face `next/font` emits).
 */
export type FontStackOverrides = { display?: string; body?: string };

export function brandToCssVars(
  brand: Brand,
  fontStacks?: FontStackOverrides
): Record<string, string> {
  const vars: Record<string, string> = {};
  const set = (name: string, value: string | null | undefined) => {
    if (value != null && value !== "") vars[name] = value;
  };

  // Colors
  set("--brand-color-primary", brand.colors.primary);
  set("--brand-color-primary-fg", brand.colors.primaryFg);
  set("--brand-color-accent", brand.colors.accent);
  set("--brand-color-background", brand.colors.background);
  set("--brand-color-surface", brand.colors.surface);
  set("--brand-color-surface-muted", brand.colors.surfaceMuted);
  set("--brand-color-text", brand.colors.text);
  // Muted text is used at 12–14px throughout the site, so WCAG AA asks for
  // 4.5:1. CMS values are chosen by hand and sometimes land just under (e.g.
  // #78716C on near-white is 4.39:1). Keep the hue, darken until it passes
  // against every surface it can sit on. See lib/design/contrast.ts.
  set(
    "--brand-color-text-muted",
    ensureContrast(brand.colors.textMuted, [
      brand.colors.background,
      brand.colors.surface,
      brand.colors.surfaceMuted,
    ])
  );
  set("--brand-color-border", brand.colors.border);

  // Fonts
  set(
    "--brand-font-display",
    fontStacks?.display ??
      (brand.fonts.display ? `"${brand.fonts.display}", sans-serif` : null)
  );
  set(
    "--brand-font-body",
    fontStacks?.body ??
      (brand.fonts.body ? `"${brand.fonts.body}", system-ui, sans-serif` : null)
  );

  // Heading sizes
  set("--brand-h-display-size", px(brand.headingSizes.display));
  set("--brand-h1-size", px(brand.headingSizes.h1));
  set("--brand-h2-size", px(brand.headingSizes.h2));
  set("--brand-h3-size", px(brand.headingSizes.h3));
  set("--brand-h4-size", px(brand.headingSizes.h4));

  // Body sizes
  set("--brand-body-lg", px(brand.bodySizes.lg));
  set("--brand-body-md", px(brand.bodySizes.md));
  set("--brand-body-sm", px(brand.bodySizes.sm));

  // Spacing
  set("--brand-space-xs", px(brand.space.xs));
  set("--brand-space-sm", px(brand.space.sm));
  set("--brand-space-md", px(brand.space.md));
  set("--brand-space-lg", px(brand.space.lg));
  set("--brand-space-xl", px(brand.space.xl));
  set("--brand-space-2xl", px(brand.space.xxl));

  // Radii
  set("--brand-radius-sm", px(brand.radii.sm));
  set("--brand-radius-md", px(brand.radii.md));
  set("--brand-radius-lg", px(brand.radii.lg));

  // Container
  set("--brand-container-lg", px(brand.containerLg));

  // Button variants → CSS variables per variant
  for (const v of brand.buttonVariants) {
    if (!v.variantName) continue;
    if (v.bg) vars[`--brand-button-${v.variantName}-bg`] = v.bg;
    if (v.textColor) vars[`--brand-button-${v.variantName}-text`] = v.textColor;
    if (v.hoverBg) vars[`--brand-button-${v.variantName}-hover-bg`] = v.hoverBg;
  }

  if (brand.domain === RESPITE_CARE_DOMAIN) {
    Object.assign(vars, {
      "--brand-color-primary": "#6129B8",
      "--brand-color-primary-fg": "#FFFFFF",
      "--brand-color-accent": "#176447",
      "--brand-color-background": "#FFFFFF",
      "--brand-color-surface": "#FCFAFF",
      "--brand-color-surface-muted": "#F2ECFB",
      "--brand-color-text": "#251739",
      "--brand-color-text-muted": "#584A65",
      "--brand-color-border": "#DFD4EF",
      "--brand-button-solid-bg": "#6129B8",
      "--brand-button-solid-text": "#FFFFFF",
      "--brand-button-solid-hover-bg": "#492082",
      "--brand-button-outline-bg": "#FFFFFF",
      "--brand-button-outline-text": "#6129B8",
      "--brand-button-outline-hover-bg": "#F2ECFB",
    });
  }

  return vars;
}

export function cssVarsToInline(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
}
