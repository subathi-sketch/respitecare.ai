# cms-platform — Runbook

A multi-tenant SEO platform: one WordPress instance + one Next.js app serves many client brands and city subdomains.

This runbook is organized around the **work you actually do**: writing/editing posts, onboarding a new brand or city, updating brand design. Architecture details are at the bottom.

- [Quick reference](#quick-reference)
- [Local development setup](#local-development-setup)
- [Content workflows (the main thing)](#content-workflows-the-main-thing)
  - [Add or edit a blog post](#add-or-edit-a-blog-post)
  - [Add an author](#add-an-author)
  - [Add a reviewer to a post (E-E-A-T)](#add-a-reviewer-to-a-post-e-e-a-t)
  - [Add FAQs to a post](#add-faqs-to-a-post)
  - [Update a brand's design tokens (colors, fonts, etc.)](#update-a-brands-design-tokens-colors-fonts-etc)
  - [Update a menu (header or footer)](#update-a-menu-header-or-footer)
  - [Add a city subdomain (location)](#add-a-city-subdomain-location)
  - [Add a new post kind (URL alias)](#add-a-new-post-kind-url-alias)
- [Onboarding a new brand](#onboarding-a-new-brand)
- [Architecture quick reference](#architecture-quick-reference)
- [Troubleshooting](#troubleshooting)

---

## Quick reference

| What | Where | URL / location |
|---|---|---|
| WordPress admin | Hosted | `https://www.blog.aimarketingtechnology.com/wp-admin/` |
| GraphQL endpoint | WordPress | `https://www.blog.aimarketingtechnology.com/graphql` |
| Next.js project | Local | `comfort-keepers/cms-platform/` |
| Dev URL index | Browser | `http://localhost:3000/dev` |
| Brand domain swap (dev only) | Code | `lib/tenant/dev-hosts.ts` |
| Per-brand templates | Code | `components/brands/<brand>/` |
| Generic blog templates | Code | `components/blog/` |
| Brand registry | Code | `lib/brands/registry.ts` |

### Key WordPress CPTs

| CPT slug | GraphQL name | What it is |
|---|---|---|
| `brand` | `Brand` / `brands` | A client brand (one per public domain). Holds design tokens. |
| `cms_menu` | `CmsMenu` / `cmsMenus` | Header/footer menu. Owned by a brand. |
| `cms_author` | `CmsAuthor` / `cmsAuthors` | Article authors and reviewers. |
| `blog_post` | `BlogPost` / `blogPosts` | Blog articles. Brand-scoped, kind-tagged. |
| `location` | `Location` / `locations` | City record (powers subdomains like `memphis.respitecare.ai`). |

### Key taxonomies

| Slug | GraphQL name | Used by |
|---|---|---|
| `post_kind` | `PostKind` / `postKinds` | Tags BlogPosts as `story`, `guide`, etc. Each brand maps URL aliases to kinds. |
| `blog_topic` | `BlogTopic` / `blogTopics` | Optional topic tags for cross-cutting categorization. |

---

## Local development setup

### One-time setup

```bash
cd comfort-keepers/cms-platform
npm install
```

Create `.env.local` (already exists in repo, gitignored):

```
WP_GRAPHQL_ENDPOINT=https://www.blog.aimarketingtechnology.com/graphql
```

### Run the dev server

```bash
npm run dev
```

Then open one of:

- `http://localhost:3000/` — the localhost dev brand
- `http://localhost:3000/dev` — **the dev index** with clickable links to every brand × city × page combo. Start here.

### How `*.localhost` works

Any modern browser resolves `*.localhost` to 127.0.0.1 automatically — no `/etc/hosts` edits needed. We use this for local testing of brand subdomains.

`lib/tenant/dev-hosts.ts` rewrites `respitecare.localhost` → `respitecare.ai` (only when `NODE_ENV=development`) so the brand resolver finds the production Brand record. To add a new brand to dev:

```ts
export const DEV_HOST_MAP: Record<string, string> = {
  "respitecare.localhost": "respitecare.ai",
  "veteranscare.localhost": "veteranscare.ai",  // ← one line per brand
};
```

After this you can hit `seattle.veteranscare.localhost:3000` and it works.

### Production behavior

`DEV_HOST_MAP` is only consulted when `NODE_ENV === "development"`. The `/dev` route returns 404 in production.

---

## Content workflows (the main thing)

### Add or edit a blog post

1. **WP admin** → Blog Posts → Add New (or click an existing post).
2. **Title** — at the top.
3. **Brand** (under "Blog Post Details") — required. Select the client brand this post belongs to.
4. **Dek** — a one-line summary that shows under the title and on cards.
5. **Hero Image** — set under "Authors" → wait, the image lives in the main fields. Upload to media library or pick existing.
6. **Authors tab:**
   - **Author** (required) — pick from CmsAuthor records.
   - **Reviewer** (optional) — pick a different author who reviewed it. Adds a "Reviewed by …" line to the byline and a `reviewedBy` to the page's Schema.org graph (huge SEO win for YMYL content).
7. **Body tab:**
   - **Body** — the WYSIWYG. Use H2/H3 headings; the renderer auto-extracts them into a sticky sidebar table of contents on desktop.
8. **FAQs tab** (optional but recommended for SEO):
   - Add Question + Answer rows. They render as an accordion at the end of the article AND emit FAQPage Schema.org markup.
9. **Meta tab:**
   - **Read time (minutes)** — leave empty for auto-calculation from body word count (~225 wpm).
   - **Last Updated** — defaults to WP modified date if empty. Set explicitly to refresh the published-date signal.
10. **SEO tab:**
    - **Meta Title** / **Meta Description** — for search engines.
    - **Robots** — defaults to `index,follow`.
    - **Canonical URL** — set if this content is republished from elsewhere.
    - **OG Image** — overrides the hero image for social cards.
11. **Sidebar — Post Kinds:** assign one (e.g., `story`, `guide`). This determines which URL alias the post lives under per brand.
12. **Sidebar — Status:** Publish (or Draft for review).

The post is now live at `<brand>.<tld>/<kindAlias>/<slug>`. For example, a `story` on respitecare.ai is at `respitecare.ai/caregivers/<slug>` because RespiteCare's `kindRoutes` in `lib/brands/registry.ts` maps `caregivers` → `story`.

**To verify locally:** open `http://localhost:3000/dev`, find your brand, and click the relevant URL.

### Add an author

1. **WP admin** → Authors → Add New.
2. **Title** — author's full name.
3. **Author Details:**
   - **Role** — e.g., "Content Strategist", "RN, Geriatric Care Manager".
   - **Credentials** — letters that appear next to the name (e.g., "RN, MSN", "M.D.").
   - **Bio** — 1-2 sentences shown in the author card at the end of articles.
   - **Photo** — square image, ideally 200×200px+. Renders as a circular avatar.
   - **Editorial Page URL** — link to the author's full bio page on your site (or LinkedIn). Used in Schema.org `author.url`.
4. **Publish.**

The author is now selectable on the Author / Reviewer fields of any blog post.

### Add a reviewer to a post (E-E-A-T)

YMYL content (health, finance, legal) ranks better when reviewed by a credentialed expert. To add one:

1. Make sure the reviewer exists as an **Author** record (see [above](#add-an-author)) with `Credentials` filled in.
2. Edit the blog post → Authors tab → **Reviewer** field → select.
3. Update.

Renders on the post as: *"Reviewed by Carol Bradley Bursack, NCCDP-certified — Owner of Minding Our Elders"*. Also injected into Schema.org as `WebPage.reviewedBy`.

### Add FAQs to a post

1. Edit the post → **FAQs** tab.
2. Click "Add FAQ" → fill Question + Answer.
3. Repeat for each FAQ (no limit).
4. Update.

Renders as an accordion at the end of the article. Each FAQ is also emitted as a Schema.org `FAQPage` mainEntity, which gives Google rich-result eligibility (the expanded FAQ snippet under your search listing).

### Update a brand's design tokens (colors, fonts, etc.)

1. **WP admin** → Brands → click the brand.
2. **Colors tab** — color picker for primary, accent, background, surface, text, border, etc. Use hex codes. Changes apply to **every page on every subdomain for that brand**.
3. **Typography tab** — font names (must be Google Fonts or available on the system), heading sizes (px), body sizes (px).
4. **Spacing & Radii tab** — `space_xs` … `space_2xl` (px), `radius_sm/md/lg` (px), `container_lg` (max width).
5. **Button Variants tab** — three locked variants (`solid`, `outline`, `ghost`) with bg / text / hover-bg colors.
6. **Update.**

Token values flow into CSS custom properties at request time, consumed by Tailwind v4 utilities and primitive components. No code change needed.

**Verify locally:** start `npm run dev`, hit the brand's dev URL, see the new color.

### Update a menu (header or footer)

1. **WP admin** → Menus → click an existing menu (e.g., "Header Menu — RespiteCare").
2. **Menu Items** field is a repeater of (Label, URL, Target).
3. Add / remove / reorder rows.
4. Update.

The brand picks which menu it uses via the **Header Menu** / **Footer Menu** post_object fields on the Brand record. To swap menus on a brand, edit the Brand and pick a different menu.

### Add a city subdomain (location)

This makes `<city>.<brand>.<tld>` a live URL with city-personalized content (city name in headlines, local phone, local address).

1. **WP admin** → Locations → Add New.
2. **Title** — city slug (lowercase, e.g. `memphis`). This is what becomes the subdomain.
3. **Location Details:**
   - **Brand** (required) — which brand this location belongs to.
   - **City** — display name (e.g., "Memphis, Tennessee").
   - **State** — full state name.
   - **Phone** — local phone (e.g., "901-555-0142").
   - **Email** — local email.
   - **Street Address**, **Address Locality**, **Address Region** (state abbrev), **Postal Code**.
   - **External Link** — optional link to a location's full info page (used in city directory listings).
   - **SEO Keywords** / **Meta Title Prefix** — for search.
4. **Publish.**
5. **Verify locally** — `http://<slug>.<brand>.localhost:3000/` should now load with city personalization. (May take up to ~60s for the location cache to refresh in dev.)
6. **Verify in production** — DNS for `<city>.<brandDomain>` must point at the deployment. Wildcard DNS (`*.<brandDomain>` → app) is usually configured once per brand at the DNS level.

The Brand templates automatically pick up location data: `RespiteCareHome` for example reads `location.city` and changes the headline to *"Respite care in Memphis…"* when on a city subdomain.

### Add a new post kind (URL alias)

Want a new content type at `/<alias>/` URLs (e.g., `/news/` for press releases, `/research/` for studies)? Two-step:

**WP side:**

1. **WP admin** → Post Kinds → Add New.
2. Name the term (e.g., "News"), slug `news`. Save.

**Next.js side** — edit `lib/brands/registry.ts`:

```ts
"respitecare.ai": {
  Home: RespiteCareHome,
  About: RespiteCareAbout,
  kindRoutes: {
    caregivers: "story",
    handbooks: "guide",
    news: "news",        // ← new
  },
},
```

That's it. Now `respitecare.ai/news` lists posts tagged with `news` post_kind, and `respitecare.ai/news/<slug>` renders single posts.

To use a different URL alias per brand, just map differently — e.g., respitecare uses `/news`, veterans uses `/announcements`, both map to the `news` post_kind.

---

## Onboarding a new brand

Adding a 26th brand. Roughly five steps:

### 1. WP: create the Brand record

- WP admin → Brands → Add New.
- Title: brand display name.
- Brand Details: domain (e.g., `memorycare.ai`), display name, tagline, logo, favicon, OG image, **all design tokens** (colors / typography / spacing / radii / button variants).
- Contact phone, email.
- Header Menu and Footer Menu — create new Menu records first (or reuse existing ones).
- Publish.

### 2. WP: seed first locations (cities)

- For each city the brand serves, create a Location record (see [Add a city subdomain](#add-a-city-subdomain-location)).

### 3. Code: add a per-brand Home template

Most brands deserve a custom Home design. Create:

```
components/brands/memorycare/
  home.tsx
  about.tsx       # optional
```

Both must accept `BrandTemplateProps = { brand: Brand; location: Location | null }`. Compose only from primitives (`Heading`, `Text`, `Surface`, `Stack`, `Grid`, `Button`, `Icon`, `Image`, `Container`).

### 4. Code: register in the brand registry

Edit `lib/brands/registry.ts`:

```ts
import { MemoryCareHome } from "@/components/brands/memorycare/home";
import { MemoryCareAbout } from "@/components/brands/memorycare/about";

export const BRAND_TEMPLATES: Record<string, BrandTemplates> = {
  // ...existing entries
  "memorycare.ai": {
    Home: MemoryCareHome,
    About: MemoryCareAbout,
    kindRoutes: {
      stories: "story",
      guides: "guide",
    },
  },
};
```

### 5. Code: add to dev host map

Edit `lib/tenant/dev-hosts.ts`:

```ts
export const DEV_HOST_MAP = {
  "respitecare.localhost": "respitecare.ai",
  "memorycare.localhost": "memorycare.ai",   // ← new
};
```

### 6. Verify

- `npm run dev`
- Open `localhost:3000/dev` — confirm the new brand appears with its cities listed.
- Click the apex link → should render the Home template with brand's tokens.
- Click a city subdomain → should render with city personalization.

### 7. Production DNS

- Point `<brand>.<tld>` and `*.<brand>.<tld>` at the deployment.
- Verify HTTPS cert covers wildcards.

---

## Architecture quick reference

### Request flow

```
Browser request to memphis.respitecare.ai/caregivers/some-post
  │
  ▼
Next.js app/[...slug]/page.tsx
  │
  ├── resolveTenant()
  │     │
  │     ├── parseHost("memphis.respitecare.ai")
  │     │     → { subdomain: "memphis", rootDomain: "respitecare.ai" }
  │     │
  │     ├── resolveBrand("respitecare.ai")
  │     │     → Brand record (cached)
  │     │
  │     └── resolveLocation(brand, "memphis")
  │           → Location record (Memphis, TN)
  │
  ├── First slug "caregivers" → kindRoutes lookup → post_kind="story"
  ├── Second slug → getBlogPostBySlug(brandId, slug, kindSlug=story)
  │
  ▼
Brand-aware render: brand tokens applied as CSS vars on <html>,
  city-specific data injected into header/footer/templates,
  body rendered through SectionRenderer or BlogPost component.
```

### Why this architecture

- **Tokens in WP, primitives in code.** WordPress holds *values* (hex colors, px sizes, font names). React holds *structure* (the JSX skeleton of a Heading or a Button). Adding a new brand is mostly a WP record + a couple of TSX files.
- **Pages as code, posts as content.** Pages (Home, About) are TSX templates per brand because each brand wants different visual identity. Posts (BlogPost) are CMS records because you publish many of them.
- **One Next.js app for everything.** Multi-brand routing happens at request time via `resolveTenant`. No per-brand deploys.

### Where things live

```
lib/
  tenant/
    resolve-brand.ts       # host → Brand
    resolve-tenant.ts      # host → { brand, location }
    dev-hosts.ts           # *.localhost → *.<tld> swap (dev only)
  wp/
    client.ts              # graphqlRequest helper
    queries/               # named GraphQL queries
    blog-loader.ts         # typed loaders for BlogPost
    location-loader.ts     # typed loaders for Location
    page-loader.ts         # NOTE: only used by sectionRenderer / unused now
  brands/
    registry.ts            # brand → templates map (Home, About, kindRoutes, optional BlogList override)
  design/
    tokens.ts              # Brand → CSS var record
    brand-context.tsx      # client-side BrandProvider
  blog/
    toc.ts                 # parse H2/H3 from body, return TOC + body with anchors
  seo/
    blog-schema.ts         # JSON-LD graph builder

components/
  primitives/              # Heading, Text, Button, Surface, Stack, Container, Grid, Image, Icon
  brands/<brand>/          # per-brand Home / About templates
  blog/                    # generic BlogList, BlogPost, Byline, ShareButtons, AuthorBioCard, FaqAccordion, TableOfContents
  site-header.tsx          # brand- and location-aware header
  site-footer.tsx          # brand- and location-aware footer

app/
  layout.tsx               # resolves tenant, applies CSS vars to <html>, renders header/footer
  page.tsx                 # home (renders templates.Home from registry)
  about/page.tsx           # about (renders templates.About from registry)
  [...slug]/page.tsx       # catch-all: blog kind routes, etc.
  dev/page.tsx             # dev-only URL index (404s in production)
  globals.css              # Tailwind v4 @theme bridging brand vars

docs/
  RUNBOOK.md               # this file
```

---

## Troubleshooting

### My new brand record isn't showing up

The brand resolver caches results for 60 seconds in dev. Wait a minute, restart dev, or clear the in-process cache by killing the dev server.

### A city subdomain returns 404

- Confirm the Location record has the **correct Brand** linked.
- The Location's **slug** must match the subdomain exactly (lowercase).
- The Location must be **published** (not draft).
- The Brand domain must be in **DEV_HOST_MAP** for local testing.

### A new blog post isn't appearing in the listing

- **Status** must be Publish.
- **Brand** must be set.
- **Post Kind** must be set, and must match the brand's `kindRoutes` mapping.
- In dev, the blog loader cache TTL is 0, so refreshing should be enough.

### Hero image isn't rendering

- Image must be uploaded to **Media Library** (not just linked from elsewhere).
- The ACF return format is `array`, so `heroImage.node.sourceUrl` is what the loader reads.

### TOC is empty

- The body must contain `<h2>` or `<h3>` HTML tags. The TinyMCE editor produces these automatically when you use Heading 2 / Heading 3 from the toolbar.

### Dev page (`/dev`) is blank

- Confirm `NODE_ENV=development` (set automatically by `npm run dev`).
- Confirm `WP_GRAPHQL_ENDPOINT` is correct in `.env.local`.
- Check the WP endpoint is reachable: `curl https://www.blog.aimarketingtechnology.com/graphql -X POST -d '{"query":"{ brands { nodes { databaseId } } }"}' -H 'Content-Type: application/json'`.

### "Connection lost" warning in WP admin

WordPress's heartbeat can flake on slow networks. It's harmless — just retry the save.

### Plugin conflicts in WP

Required plugins (do not deactivate):

- ACF Pro
- WPGraphQL
- WPGraphQL for ACF
- Custom Post Type UI

Other plugins that *write* to WP content (e.g., Blog Post Connector) can theoretically affect default `post` records, but our content lives in `blog_post`, not `post`, so they don't interfere.
