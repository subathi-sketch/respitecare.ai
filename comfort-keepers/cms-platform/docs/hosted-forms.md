# Hosted forms (`/f/<slug>`)

Standalone pages that host a third-party form embed — in practice the Vendasta
custom form widget — on our own domain, at `forms.wigoh.ai`.

These forms are **org-wide**. They carry no brand or location association. The
hosting brand supplies chrome and design tokens through the root layout and
nothing else, so the same slug renders identically on any brand domain.

## Why this exists

The Vendasta widget is distributed only as an embed script; there is no hosted
page to link to. To hand someone a URL, we have to host the page.

## There is no authorization table

A form renders if its WP post is published, and 404s otherwise. That is the
entire gate.

The earlier implementation in `partner-api` (`GET /survey`) needed an
allowlist table because the widget config travelled in the URL as a base64
`?data` blob, which meant any caller could craft one. Here the config lives in
the record, so there is no mismatched pair to defend against.

## WordPress setup

Two imports in the ACF admin, in this order. No plugin upload, no PHP.

**1. Import the post type.** ACF → Tools → Import Post Types, using
`cms-platform-wp/acf-form-post-type.json`. Registers `form` with
`rewrite: no_permalink`, since the public URL is served by Next at
`/f/<slug>` rather than by WordPress.

**2. Import the field group.** ACF → Tools → Import Field Groups, using
`cms-platform-wp/acf-form-details.json` (field group `group_form_details`,
GraphQL field `formDetails`).

After importing, confirm on the post type's **Advanced → GraphQL** tab that
"Show in GraphQL" is on with single/plural names `form` / `forms`. The Next
query targets `form(id: $slug, idType: SLUG)`, so if those are missing or
different the route will 404 on every slug. Depending on the ACF and
WPGraphQL-for-ACF versions in use, the GraphQL keys in the import may need to
be set by hand once.

The post type key is `form`, matching the unprefixed convention of the
sibling CPTs (`brand`, `location`, `menu`). If a form plugin is ever installed
that claims the same key, change the key here and in the `location` rule of
`acf-form-details.json`; the GraphQL names — and so all the Next code — stay
as they are.

A PHP plugin that registers the same CPT is available in git history
(`cms-platform-wp/cms-form-cpt.php`, commit `e8ee3be2`) as a fallback if the
ACF route doesn't expose the GraphQL settings. Use one or the other, never
both.

Fields:

| field | GraphQL | notes |
|---|---|---|
| `heading` | `heading` | falls back to the post title |
| `intro` | `intro` | optional paragraph, plain text |
| `form_embed` | `formEmbed` | the embed script, rendered verbatim |
| `logo` | `logo` | falls back to the hosting brand's logo |
| `color_primary` | `colorPrimary` | overrides the brand token on this page |
| `color_primary_fg` | `colorPrimaryFg` | text on top of the primary color |
| `color_background` | `colorBackground` | page background |
| `noindex` | `noindex` | on by default |

## Per-form branding

Form pages sit outside the `(site)` route group, so they get no site header,
footer or chatbot. They render their own logo instead, which is what lets one
host serve forms that each look like whoever they are for.

Each branding field is optional and falls back to the hosting brand's
equivalent. The overrides are applied as `--brand-*` CSS variables on the page
subtree, so any token left empty keeps resolving against the value set on
`<html>`.

**The embedded form itself does not restyle.** `primaryColor`,
`backgroundColor`, `borderColor` and the rest are baked into the base64 `data`
attribute on the embed script, and the widget renders in its own DOM. These
fields style the page *around* the form. To change the form's own colors,
rebuild the embed where the form was created.

## Brand record

Create a Brand in WP with **`domain` set to the full subdomain**:

```
domain = forms.wigoh.ai
```

Not `wigoh.ai`. `resolveBrand()` checks for an exact host match before it
treats the leading label as a city, so registering the apex would make
`forms.wigoh.ai` resolve as the `forms` *location* of `wigoh.ai`, fail to find
a matching Location record, and 404 (`lib/tenant/resolve-brand.ts:229-241`).
Registering the full subdomain hits the exact-match branch instead. This stays
correct if `wigoh.ai` is later added as its own brand.

Fill in the display name, colors, fonts, spacing, radii and logo/favicon as for
any other brand. Legal, address and SMS fields are only needed if you add
`/privacy` or `/terms` to this brand later.

## Code-side registration

Already committed:

- `lib/tenant/dev-hosts.ts` — `forms.wigoh.localhost` → `forms.wigoh.ai`
- `next.config.mjs` — dev origin via `FLAT_BRANDS`

**No `lib/brands/registry.ts` entry is needed.** The registry drives `/`,
`/about`, `/contact` and `[...slug]`; `/f/<slug>` does not consult it. A
forms-only brand therefore needs no per-brand template components, and `/` on
that host will 404 until someone adds a `Home` template. That is intentional
— add one only if you want a landing page there.

## Deployment

- DNS: `forms.wigoh.ai` → the Cloud Run service. A single host, so no wildcard
  cert is required.
- Cloud Run domain mapping for `forms.wigoh.ai`.

## Adding a form

1. Create the Vendasta form; copy its embed script.
2. New `form` post in WP; set the slug (this becomes the URL).
3. Paste the script into **Form Embed**.
4. Publish. It is live at `https://forms.wigoh.ai/f/<slug>`.

Unpublish to take it down.

## Notes

- Form pages are `noindex` by default. Turn it off per form if a form is meant
  to be found in search.
- If `form_embed` is empty the page renders a visible `<TODO: …>` marker rather
  than falling back to `NativeContactForm`, which does not submit anywhere
  (`components/contact/native-form.tsx`).
- Submissions go straight from the browser to Vendasta. Nothing about a
  submission passes through this app, so there is no attribution or logging
  here to configure.
