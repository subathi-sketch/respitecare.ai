import { gql } from "./client";
import { GET_FORM_BY_SLUG } from "./queries/form";

export type FormRecord = {
  databaseId: number;
  slug: string;
  title: string;
  heading: string | null;
  intro: string | null;
  /** Third-party form embed HTML, rendered verbatim by <FormEmbed>. */
  embed: string | null;
  noindex: boolean;
  /**
   * Per-form branding. Each is optional and falls back to the hosting brand's
   * equivalent token. These style the page around the form only — the embed
   * renders in the widget's own DOM with colors baked into its config.
   */
  logo: string | null;
  logoAlt: string | null;
  colorPrimary: string | null;
  colorPrimaryFg: string | null;
  colorBackground: string | null;
};

const REVALIDATE = process.env.NODE_ENV === "development" ? 0 : 300;

function shape(node: any): FormRecord {
  const d = node.formDetails || {};
  return {
    databaseId: node.databaseId,
    slug: node.slug,
    title: node.title,
    heading: d.heading || null,
    intro: d.intro || null,
    embed: d.formEmbed || null,
    // ACF true_false comes back as a boolean; default to noindex when absent.
    noindex: d.noindex ?? true,
    logo: d.logo?.node?.sourceUrl ?? null,
    logoAlt: d.logo?.node?.altText || null,
    colorPrimary: d.colorPrimary || null,
    colorPrimaryFg: d.colorPrimaryFg || null,
    colorBackground: d.colorBackground || null,
  };
}

/**
 * Resolve a Form by its slug, brand-agnostic.
 *
 * Forms are org-wide: they carry no brand or location association, so the
 * same slug resolves identically on every brand domain. The hosting brand
 * only supplies chrome and tokens.
 *
 * Unlike the brand/location loaders, this queries a single record by slug
 * rather than fetching the full set into an in-process cache. Forms are
 * looked up one at a time and never enumerated, so the fetch-all pattern
 * would cost more as the set grows. Caching is left to the Next fetch cache
 * via `revalidate`.
 *
 * Draft and private posts are not returned to unauthenticated WPGraphQL
 * requests, so an unpublished form 404s. That is the intended gate — there
 * is no separate authorization table.
 */
export async function getFormBySlug(slug: string): Promise<FormRecord | null> {
  if (!slug) return null;
  const data = await gql<{ form: any | null }>(
    GET_FORM_BY_SLUG,
    { slug },
    REVALIDATE
  );
  if (!data.form) return null;
  return shape(data.form);
}
