/**
 * Accessibility palette override for eldercareservicesnearme.com.
 *
 * The CMS brand primary (#99ad7a — a light sage) only reaches 2.4:1 as text on
 * white and 2.4:1 as a solid button fill holding white text, so every
 * `text-primary`, `bg-primary` and shared header/footer primary button fails
 * WCAG AA (needs 4.5:1 for normal text, 3:1 for large text).
 *
 * Brand colors are owned by marketing in the CMS, so rather than editing CMS
 * data we re-point the brand token for this brand's pages at the closest sage
 * that clears AA everywhere the token is used:
 *
 *   #5f7049  →  5.4:1 on white, 5.0:1 on the lightest tint (`primary/10` over
 *               #f8f8f8), 5.4:1 for white text on the solid fill.
 *
 * The declaration needs `!important` because brand tokens are inlined as a
 * `style` attribute on <html> (see app/layout.tsx + lib/design/tokens.ts),
 * which otherwise outranks any stylesheet rule. Rendering this once per page
 * keeps the header, footer, shared sections and brand templates consistent.
 */
export const ELDERCARE_PRIMARY = "#5f7049";

/**
 * The same hue lifted for dark surfaces (#101828 / gray-900 cards). The darker
 * AA primary above only reaches 3.3:1 on those cards, while this shade holds
 * 8.4:1 and is nearly identical to the original #99ad7a the design used there.
 * Exported as a class literal so Tailwind's scanner can see the candidate.
 */
export const ELDERCARE_PRIMARY_ON_DARK = "#a4b98a";
export const ELDERCARE_PRIMARY_ON_DARK_CLASS = "text-[#a4b98a]";

export function ElderCareAccessiblePalette() {
  return (
    <style>{`:root{--brand-color-primary:${ELDERCARE_PRIMARY} !important}`}</style>
  );
}
