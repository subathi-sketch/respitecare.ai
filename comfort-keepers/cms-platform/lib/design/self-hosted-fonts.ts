/**
 * Self-hosted brand fonts (server module).
 *
 * Brand fonts are CMS-driven (`brand.fonts.display` / `brand.fonts.body`) because
 * changing a font in WordPress must not need a deploy. That rules out declaring
 * "the brand font" as a single `next/font` call — but the *set* of families the
 * brands actually use is small and stable, so each of them is declared here at
 * build time and picked per request.
 *
 * Why this exists: loading the families from fonts.googleapis.com costs two
 * extra origins (fonts.googleapis.com for the CSS, fonts.gstatic.com for the
 * woff2). Lighthouse's simulated LCP charges a full DNS+TLS handshake for each
 * new origin before the stylesheet can even be requested, which is the whole
 * difference between ~87 and >90 Performance on the image-hero brands. With
 * `next/font` the CSS is emitted into the app's own stylesheet and the woff2 is
 * served same-origin from `/_next/static/media`.
 *
 * Every family is declared with `preload: false`: this module is imported by a
 * route that serves all 8 brands, so a preload would make every brand fetch
 * every other brand's font file. The files are instead pulled in by the
 * `@font-face` rule for the family the page actually uses, same-origin and on a
 * connection the page already has.
 *
 * Weights: only what the CSS uses (font-light … font-black, i.e. 300–900, see
 * `lib/design/google-fonts.ts`). The families that Google ships as variable
 * fonts are declared as variable so one file covers the whole range (smaller,
 * and one request instead of up to 7); Poppins is static-only on Google and
 * gets the explicit weight list. `adjustFontFallback` stays on so the fallback
 * face is metric-compatible and the swap barely moves anything (CLS ~0), and
 * `display: "swap"` matches what the Google stylesheet asked for.
 */

import {
  Bodoni_Moda,
  DM_Sans,
  Manrope,
  Montserrat,
  Outfit,
  Plus_Jakarta_Sans,
  Poppins,
  Raleway,
} from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false });
const raleway = Raleway({ subsets: ["latin"], display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false });
const bodoniModa = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false });

// Poppins has no variable version on Google Fonts, so the weights are listed.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: false,
});

type AnyFont = ReturnType<typeof DM_Sans>;

/**
 * CMS family name (normalized) → the next/font handle for it.
 *
 * Keys are lowercase with collapsed whitespace: the CMS stores some names
 * lowercased ("poppins"), and the same value can pick up a stray double space.
 */
const SELF_HOSTED: Record<string, AnyFont> = {
  "dm sans": dmSans,
  outfit,
  montserrat,
  "plus jakarta sans": plusJakartaSans,
  raleway,
  manrope,
  "bodoni moda": bodoniModa,
  poppins,
};

function normalizeFamily(name: string | null | undefined): string | null {
  if (!name) return null;
  const key = name.replace(/["']/g, "").trim().replace(/\s+/g, " ").toLowerCase();
  return key || null;
}

/**
 * The CSS `font-family` stack for a CMS family name, or `null` when the name is
 * not one of the families above (a future brand's font — it keeps the Google
 * Fonts path, see components/seo/brand-fonts.tsx).
 *
 * The stack cannot be built from the CMS string: the CMS stores some names
 * lowercased ("poppins"), and `next/font` pairs every family with a
 * metric-override fallback face named `<Family> Fallback` that has to sit in the
 * chain to keep the swap from moving anything. `font.style.fontFamily` is
 * exactly `'<Family>', '<Family> Fallback'` — the family Next emitted into the
 * stylesheet plus that fallback.
 */
export function selfHostedFontFamily(name: string | null | undefined): string | null {
  const key = normalizeFamily(name);
  if (!key) return null;
  const font = SELF_HOSTED[key];
  return font ? font.style.fontFamily : null;
}

export type BrandFontStacks = { display?: string; body?: string };

/** Both brand font stacks, resolved against the self-hosted families. */
export function brandFontStacks(fonts: {
  display: string | null;
  body: string | null;
}): BrandFontStacks {
  const display = selfHostedFontFamily(fonts.display);
  const body = selfHostedFontFamily(fonts.body);
  return {
    ...(display ? { display: `${display}, sans-serif` } : {}),
    ...(body ? { body: `${body}, system-ui, sans-serif` } : {}),
  };
}
