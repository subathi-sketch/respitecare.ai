/**
 * Trusted Memory Care brand contrast correction.
 *
 * The brand's primary teal (#00A3C4 / #0EA5E9) only reaches 2.98:1 against white,
 * which fails WCAG AA both as a text colour on light surfaces and as a background
 * behind white text. `lib/design/tokens.ts` puts the brand colours on <html> as an
 * inline style, so the shared header/footer `Button` primitives (which read the
 * brand tokens) cannot be fixed from a brand template alone without re-declaring
 * the token. A darker shade of the same hue (4.99:1 with white, 4.86:1 on white)
 * is declared here, scoped to the pages that render this brand's templates.
 */
const CONTRAST_SAFE_THEME = `
:root{
  --brand-color-primary:#007A93 !important;
  --brand-button-solid-bg:#007A93 !important;
  --brand-button-solid-text:#FFFFFF !important;
  --brand-button-solid-hover-bg:#007A93 !important;
}
`;

export function TrustedMemoryCareTheme() {
  return <style dangerouslySetInnerHTML={{ __html: CONTRAST_SAFE_THEME }} />;
}
