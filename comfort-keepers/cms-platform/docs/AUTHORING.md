# Authoring a Blog Post — end to end

The cms-platform serves blog content from WordPress (Custom Post Type `blog_post`). A post is a row in WP + a set of taxonomy/ACF associations that determine where, how, and to whom it renders.

This doc covers both paths:
- **Editorial workflow** — humans clicking through WP admin (typical for content team).
- **Programmatic workflow** — scripted creation via the WP REST API (for backfills, migrations, automation).

---

## 1. Prerequisites

### 1.1 Auth

Every write operation against WordPress requires authentication. We use **JWT via the WPGraphQL JWT Authentication plugin**. See [`SETUP.md`](./SETUP.md) for the one-time `.env.local` setup.

Once set up, all the curl examples below can be replaced with the helper:

```bash
scripts/wp-author.sh rest POST '/wp-json/wp/v2/blog_post' '<json>'
scripts/wp-author.sh gql        '<graphql-body-json>'
```

The helper transparently mints + caches a JWT and adds `Authorization: Bearer <jwt>` to each request.

If you need to call WP directly without the helper (in another tool or environment), the auth flow is:

1. POST to `${WP_GRAPHQL_ENDPOINT}` with the login mutation:
   ```graphql
   mutation Login($u:String!, $p:String!) {
     login(input: {username:$u, password:$p}) { authToken refreshToken }
   }
   ```
2. Capture `authToken` (5-min TTL) — send as `Authorization: Bearer <authToken>` on every subsequent request to either `/wp-json/...` (REST) or `${WP_GRAPHQL_ENDPOINT}` (GraphQL).
3. When it expires, use the `refreshToken` (1-year TTL) to mint a new authToken via the `refreshJwtAuthToken` mutation.

### 1.2 Reference data IDs

A new post depends on existing records you'll need IDs for. Fetch them once and cache:

```bash
# Brands (each post is scoped to exactly one)
curl "$WP/wp-json/wp/v2/brand?per_page=50&_fields=id,title,slug"

# Authors (post_object reference — the post's bylined writer)
curl "$WP/wp-json/wp/v2/cms_author?per_page=50&_fields=id,title,slug"

# Locations (optional, restricts post to specific city subdomains)
curl "$WP/wp-json/wp/v2/location?per_page=200&_fields=id,title,slug"

# Topic terms (blog_topic taxonomy)
curl "$WP/wp-json/wp/v2/blog_topic?per_page=50&_fields=id,name,slug"

# Kind terms (post_kind taxonomy — usually "story" or "guide")
curl "$WP/wp-json/wp/v2/post_kind?per_page=50&_fields=id,name,slug"
```

Where `$WP` is `https://www.blog.aimarketingtechnology.com` (the headless WordPress origin).

---

## 2. Required + optional fields

| Field | Required? | Where it lives | Notes |
|---|---|---|---|
| `title` | yes | Post field | Post title (becomes default `<title>` and `<h1>`) |
| `slug` | auto | Post field | Auto-derived from title if omitted; URL-safe |
| `status` | yes | Post field | `publish` to make visible; `draft` while writing |
| `post_kind` | yes | Taxonomy | `story` (narrative) or `guide` (instructional) — drives the URL alias (`/caregivers/<slug>` vs `/handbooks/<slug>`) |
| `blog_topic` | recommended | Taxonomy | One or more topic terms (caregiver-stories, memory-care, respite-care, etc.) — used for chips, /topics/[slug] archive, filter UI, related-posts |
| ACF `brand` | yes | post_object | The Brand record this post belongs to |
| ACF `author` | yes | post_object | The CmsAuthor record this post is bylined under |
| ACF `reviewer` | optional | post_object | Second CmsAuthor for "Reviewed by" E-E-A-T line |
| ACF `dek` | recommended | textarea | One-line subtitle shown under title + on cards |
| ACF `body` | yes | wysiwyg | The article HTML |
| ACF `hero_image` | recommended | image | Hero photo (and OG fallback) |
| ACF `og_image` | optional | image | Social-sharing image (defaults to hero_image) |
| ACF `faqs` | optional | repeater | Q&A rows — render as accordion + emit FAQPage JSON-LD |
| ACF `read_time_minutes` | optional | number | Override; auto-calculates from word count if empty |
| ACF `last_updated_at` | optional | date | "Last reviewed" date for E-E-A-T |
| ACF `meta_title` / `meta_description` | optional | text | SEO overrides; fall back to title + dek |
| ACF `canonical_url` | optional | url | Override canonical (use for syndicated content) |
| ACF `robots` | optional | text | Default `index,follow` — set to `noindex,nofollow` to hide from search |
| ACF `locations` | optional | post_object (multi) | **Empty = post shows on apex + every city.** Non-empty = restricted to those city subdomains only. |

---

## 3. Editorial workflow (WP admin)

For your content team. No code, no API.

1. **WP admin → Blog Posts → Add new Blog Post**
2. Enter the **title** at the top.
3. **Right sidebar:**
   - **Post Kinds** box → check `story` or `guide` (exactly one).
   - **Blog Topics** box → check one or more topics (Memory Care, Respite Care, etc.).
   - **Status** → keep as Draft until ready, then Publish.
4. **Blog Post Details panel (ACF):**
   - **Brand** → select the brand (e.g. RespiteCare.ai).
   - **Locations (optional)** → leave empty for apex + every city; pick cities to restrict.
   - **Dek (subtitle)** → 1-line summary.
   - **Hero Image** → upload or pick from library.
   - **Authors tab** → pick Author (required) and Reviewer (optional).
   - **Body tab** → write the article. Use H2/H3 headings — they become anchor links + appear in the Table of Contents.
   - **FAQs tab** → add Q&A rows if applicable.
   - **Meta tab** → override read time / last-updated if needed.
   - **SEO tab** → override title/description/canonical/robots/OG if needed.
5. **Publish.**
6. **Verify** — open the brand's site (e.g. `https://respitecare.ai/caregivers/<slug>`) and confirm the post renders with the right topic chips, byline, FAQs, related posts.

---

## 4. Programmatic workflow (REST API)

For backfills, migrations, automated content imports. Run from any environment with auth credentials.

### 4.1 Create the post (status=draft so you can finish wiring fields)

```bash
curl -X POST "$WP/wp-json/wp/v2/blog_post" \
  -H "Authorization: Bearer $JWT" \
  -H 'Content-Type: application/json' \
  -d '{
    "title": "The morning I let myself sleep in",
    "slug": "the-morning-i-let-myself-sleep-in",
    "status": "draft"
  }'
```

The response includes the post `id` — capture it for the next calls (`POST_ID` below).

### 4.2 Assign taxonomies

`post_kind` and `blog_topic` are both `rest_base`'d taxonomies; pass arrays of term IDs.

```bash
curl -X POST "$WP/wp-json/wp/v2/blog_post/$POST_ID" \
  -H "Authorization: Bearer $JWT" \
  -H 'Content-Type: application/json' \
  -d '{
    "post_kind":  [<story_term_id>],
    "blog_topic": [150, 151]
  }'
```

To **add** a topic without losing existing ones, fetch current terms first, append, send back the full array. Sending `[]` clears.

### 4.3 Set ACF fields

ACF fields are written through the same post endpoint via the `acf` block (the WP install exposes ACF in REST). Note: the WPGraphQL field names are camelCase; the REST `acf.*` keys use the underscore names from the ACF JSON.

```bash
curl -X POST "$WP/wp-json/wp/v2/blog_post/$POST_ID" \
  -H "Authorization: Bearer $JWT" \
  -H 'Content-Type: application/json' \
  -d '{
    "acf": {
      "brand": <brand_post_id>,
      "author": <author_post_id>,
      "reviewer": <author_post_id_or_null>,
      "dek": "A small first step that changed how a Lexington family thought about respite care.",
      "hero_image": <media_id>,
      "body": "<p>James had not slept past 5:30 in two years…</p>",
      "faqs": [
        { "question": "When should you start respite?", "answer": "Before…" }
      ],
      "read_time_minutes": null,
      "last_updated_at": "2026-05-10",
      "meta_title": "",
      "meta_description": "",
      "canonical_url": "",
      "robots": "index,follow",
      "locations": []
    }
  }'
```

For the `body` WYSIWYG, send HTML. Use `<h2>` / `<h3>` for section headings — the Table of Contents component picks them up automatically.

### 4.4 Upload media (for hero_image / og_image)

```bash
curl -X POST "$WP/wp-json/wp/v2/media" \
  -H "Authorization: Bearer $JWT" \
  -H "Content-Disposition: attachment; filename=hero.jpg" \
  -H "Content-Type: image/jpeg" \
  --data-binary @hero.jpg
```

Response has `id` — pass it as `hero_image` / `og_image` in the ACF block.

### 4.5 Publish

```bash
curl -X POST "$WP/wp-json/wp/v2/blog_post/$POST_ID" \
  -H "Authorization: Bearer $JWT" \
  -H 'Content-Type: application/json' \
  -d '{"status":"publish"}'
```

### 4.6 Verify via GraphQL

```bash
curl -X POST "$WP/graphql" -H 'Content-Type: application/json' -d '{
  "query": "{ blogPost(id: \"the-morning-i-let-myself-sleep-in\", idType: SLUG) { databaseId title postKinds { nodes { slug } } blogTopics { nodes { slug name } } blogPostDetails { brand { nodes { ... on Brand { brandDetails { domain } } } } } } }"
}'
```

And in the browser: `https://<brand-domain>/<alias>/<slug>` — `<alias>` is `caregivers` for stories, `handbooks` for guides on respitecare.ai (per the brand's `kindRoutes` mapping in `lib/brands/registry.ts`).

---

## 5. Where the post shows up

After publish, the post automatically appears in all four UI surfaces — no extra work needed:

| Surface | URL | Driven by |
|---|---|---|
| Single post page | `/<alias>/<slug>` | post_kind → alias (caregivers / handbooks) |
| Blog list (by kind) | `/<alias>` | post_kind |
| Topic chips on post + cards | inline | blog_topic terms |
| Topic filter pill row | `/<alias>?topic=<slug>` | blog_topic + ?topic query param |
| Topic archive page | `/topics/<topic-slug>` | blog_topic |
| Sitemap | `/sitemap.xml` | All published posts auto-included |
| Related posts | bottom of post page | Posts sharing >=1 blog_topic with this one, falls back to same kind |

---

## 6. Multi-tenant scoping

- **Brand scope:** every post belongs to exactly one Brand record (via ACF `brand`). It only renders on that brand's domain (e.g. respitecare.ai or trustedcomfortcare.com). Same post can't be cross-brand.
- **Location scope (optional):** ACF `locations` is empty by default — the post shows on the apex domain AND all city subdomains. Pick locations to restrict (e.g. tag `Memphis` to make the post only appear on `memphis.respitecare.ai`).

---

## 7. Common gotchas

- **Post doesn't appear on the site after publish** — check the brand is set correctly. If you're on `respitecare.ai` but the post's `brand` is `localhost`, it won't render.
- **Post 404s on a city subdomain** — check `locations` on the post. If non-empty and the current subdomain isn't in the list, the post is intentionally hidden.
- **Topic chip doesn't show up** — confirm the term was checked in WP admin (Blog Topics box). If newly created, you may need to restart the dev server to clear the GraphQL fetch cache (10-minute revalidate window).
- **Wrong URL alias** — check the brand's `kindRoutes` in `lib/brands/registry.ts`. For respitecare.ai: stories → `/caregivers`, guides → `/handbooks`. For localhost dev: stories → `/stories`, guides → `/guides`.
- **Body lost formatting after paste** — the body is a WYSIWYG. If you paste HTML directly through the visual editor, switch to the Text/HTML tab in TinyMCE first.
- **Featured image not appearing on social shares** — set `og_image` separately. The hero image is used for in-page display; OG image is used for Twitter/Facebook cards.

---

## 8. Preflight validation

Before the site deploys to Cloud Run, `scripts/preflight-check.sh` runs against the just-built container. If a blog post breaks any of these, the build fails:

- Broken internal link (e.g., the post links to `/some-page` that 404s)
- Missing canonical, title, meta description, OG tags, or JSON-LD
- More than one `<h1>` on the page (headings should be h2/h3)
- An `<img>` without `alt`
- A placeholder string (`<TODO>`, `lorem`, `example.com`) anywhere in the rendered HTML
- An email address whose domain has no MX record

Run it locally to test:

```bash
BASE_URL=http://127.0.0.1:3000 \
  BRANDS="respitecare.localhost" \
  bash comfort-keepers/cms-platform/scripts/preflight-check.sh
```

---

## 9. Quick reference: minimum payload for a new post via REST

```jsonc
// POST /wp-json/wp/v2/blog_post  (with Authorization header)
{
  "title": "Choosing the right respite care for someone with dementia",
  "status": "publish",
  "post_kind": [<guide_term_id>],
  "blog_topic": [<memory_care_term_id>, <respite_care_term_id>],
  "acf": {
    "brand": <brand_post_id>,
    "author": <author_post_id>,
    "dek": "What to ask, what to look for, and the warning signs of a bad fit.",
    "hero_image": <media_id>,
    "body": "<p>Dementia care isn't generic care…</p><h2>The questions that matter</h2>…",
    "locations": []
  }
}
```

That's the bare minimum that passes preflight. Add SEO overrides, FAQs, reviewer, etc. as the article warrants.
