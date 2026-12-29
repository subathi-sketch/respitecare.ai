/**
 * Small color-contrast helpers used when turning CMS brand colors into CSS
 * variables.
 *
 * Brand colors come from a CMS, so they are not always accessible: a muted text
 * color that looked fine in a design tool can land at 4.39:1 on the brand's
 * background and fail WCAG AA (Lighthouse's color-contrast audit). We only
 * nudge a token when it fails — the brand's chosen hue is preserved.
 */

type RGB = [number, number, number];

const NAMED: Record<string, string> = {
  white: "#ffffff",
  black: "#000000",
  transparent: "",
};

/** Parses #rgb, #rrggbb, rgb()/rgba(), and a few keywords. Returns null otherwise. */
export function parseColor(input: string | null | undefined): RGB | null {
  if (!input) return null;
  let value = input.trim().toLowerCase();
  if (NAMED[value]) value = NAMED[value];
  if (!value) return null;

  if (value.startsWith("#")) {
    const hex = value.slice(1);
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16),
        parseInt(hex[1] + hex[1], 16),
        parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6 || hex.length === 8) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
    return null;
  }

  const rgb = value.match(/^rgba?\(([^)]+)\)$/);
  if (rgb) {
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    if (parts.length >= 3 && parts.slice(0, 3).every((n) => Number.isFinite(n))) {
      return [parts[0], parts[1], parts[2]];
    }
  }

  return null;
}

export function toHex(rgb: RGB): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${clamp(rgb[0]).toString(16).padStart(2, "0")}${clamp(rgb[1])
    .toString(16)
    .padStart(2, "0")}${clamp(rgb[2]).toString(16).padStart(2, "0")}`;
}

function channelLuminance(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function luminance(rgb: RGB): number {
  return (
    0.2126 * channelLuminance(rgb[0]) +
    0.7152 * channelLuminance(rgb[1]) +
    0.0722 * channelLuminance(rgb[2])
  );
}

export function contrastRatio(a: RGB, b: RGB): number {
  const la = luminance(a);
  const lb = luminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

function mix(from: RGB, to: RGB, amount: number): RGB {
  return [
    from[0] + (to[0] - from[0]) * amount,
    from[1] + (to[1] - from[1]) * amount,
    from[2] + (to[2] - from[2]) * amount,
  ];
}

const AA_NORMAL = 4.5;

/**
 * Returns `foreground` unchanged when it already reaches `min` against every
 * background it may sit on; otherwise returns a darkened (on light surfaces) or
 * lightened (on dark surfaces) variant with the same hue that does.
 *
 * Unparseable input is returned untouched — we never invent a color.
 */
export function ensureContrast(
  foreground: string | null | undefined,
  backgrounds: (string | null | undefined)[],
  min = AA_NORMAL
): string | null | undefined {
  const fg = parseColor(foreground);
  if (!fg) return foreground;

  const bgs = backgrounds
    .map((bg) => parseColor(bg))
    .filter((bg): bg is RGB => Boolean(bg));
  if (bgs.length === 0) return foreground;

  // Worst case wins: the surface this text has the least contrast against.
  const worst = bgs.reduce(
    (acc, bg) => (contrastRatio(fg, bg) < contrastRatio(fg, acc) ? bg : acc),
    bgs[0]
  );

  if (contrastRatio(fg, worst) >= min) return foreground;

  const target: RGB = luminance(worst) > 0.5 ? [0, 0, 0] : [255, 255, 255];

  // Blend toward black/white until the worst case passes. 20 steps of 5% is
  // plenty: even a mid grey crosses 4.5:1 well before the limit.
  for (let step = 1; step <= 20; step++) {
    const candidate = mix(fg, target, step * 0.05);
    if (bgs.every((bg) => contrastRatio(candidate, bg) >= min)) {
      return toHex(candidate);
    }
  }

  return toHex(target);
}
