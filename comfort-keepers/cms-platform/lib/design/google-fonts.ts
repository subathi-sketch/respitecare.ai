/**
 * Brand font URLs (server-safe, no side effects).
 *
 * Brand fonts are CMS-driven — `brand.fonts.display` / `brand.fonts.body` hold a
 * Google Fonts family name per brand. The families the current brands use are
 * declared with `next/font` in `lib/design/self-hosted-fonts.ts` and served
 * same-origin; this module is the fallback for any family that is not in that
 * list (a brand whose font was changed in the CMS), so it has to keep working
 * for arbitrary names.
 */

/** Weights the shared CSS actually uses (font-light … font-black). */
export const FONT_WEIGHTS = ["300", "400", "500", "600", "700", "800", "900"] as const;

/**
 * Google 400s on a lowercased family name (`family=poppins` answers with an HTML
 * error page), and one brand's CMS value is stored as "poppins". An
 * all-lowercase name is therefore title-cased; mixed-case names ("DM Sans",
 * "Plus Jakarta Sans") are left exactly as authored — title-casing those would
 * corrupt them.
 */
function normalizeFamily(name: string): string {
  if (name !== name.toLowerCase()) return name;
  return name.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * `https://fonts.googleapis.com/css2?family=A:wght@300;…;900&family=B:…&display=swap`
 *
 * Only the latin subset is downloaded by the browser (Google ships every subset
 * with a `unicode-range`), and only the weights the CSS references are
 * requested: 100/200 were requested before but never used, and 600 (font-semibold)
 * was missing, so it fell back to a synthesised bold.
 */
export function googleFontsHref(families: (string | null | undefined)[]): string | null {
  const names = Array.from(
    new Map(
      families
        .map((f) => f?.trim())
        .filter((f): f is string => Boolean(f))
        .map((f) => [f.toLowerCase(), normalizeFamily(f)] as const)
    ).values()
  );

  if (names.length === 0) return null;

  const weights = FONT_WEIGHTS.join(";");
  const query = names
    .map((f) => `family=${encodeURIComponent(f).replace(/%20/g, "+")}:wght@${weights}`)
    .join("&");

  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}
