# On-Page SEO Checklist — per post

The "definition of done" for every blog post on respitecare.ai. Each row maps to a real ACF or REST field the CMS already exposes — writers don't invent new ones.

Pair this with [`SEO-CONTENT-STRATEGY.md`](./SEO-CONTENT-STRATEGY.md) for cluster context and [`AUTHORING.md`](./AUTHORING.md) for the mechanical "how to create a post" steps.

---

## 1. Field-by-field rules

| # | Element | CMS field | Rule |
|---|---|---|---|
| 1 | URL slug | `slug` (auto from `title`) | 3–5 words. Primary keyword present. Hyphens, no stopwords, no dates. Override the auto-slug if it bloats past 60 chars. |
| 2 | H1 / page title | `title` (REST) | 50–60 characters. Primary keyword in the first 30 characters. Title-case major words. |
| 3 | SEO title (`<title>`) | `acf.meta_title` | Only override when you need brand suffix or to fit a long-tail variant. Pattern: `<Primary Keyword> \| <Modifier> \| RespiteCare.ai`. Falls back to `title` if empty. |
| 4 | Meta description | `acf.meta_description` | 140–160 characters. Primary keyword **once**. One implicit CTA ("learn how", "see what to ask"). Must NOT duplicate `dek`. |
| 5 | Subtitle (page hero) | `acf.dek` | One sentence, ~100–140 chars. Hook the reader. Different angle from meta_description. |
| 6 | Hero image | `acf.hero_image` (media ID) | Real photograph preferred over stock. ≥1200×675 px. Alt text on the media item: descriptive sentence including primary keyword once (e.g., "Family caregiver and senior reviewing respite care options at home"). |
| 7 | Social card image | `acf.og_image` (media ID) | Only set when the hero crops poorly at 1200×630. Otherwise leave empty — falls back to hero. |
| 8 | Body | `acf.body` (HTML) | **Pillars:** 1500–2200 words. **Cluster posts:** 800–1200 words. One H2 every 200–300 words. No H3 before its parent H2. Every `<img>` has `alt`. Use `<strong>` for genuine emphasis, not keyword bolding. |
| 9 | FAQs | `acf.faqs[]` | 4–6 question/answer pairs. Each answer 40–90 words. Lift questions from People-Also-Ask. Triggers `FAQPage` JSON-LD automatically (see `lib/seo/blog-schema.ts`). |
| 10 | Author | `acf.author` (single post_object) | Required. Match author expertise to topic. The byline's `credentials` field carries the YMYL trust. |
| 11 | Reviewer | `acf.reviewer` (single post_object) | **Required for YMYL** (medical, financial, legal). Reviewer drives `WebPage.reviewedBy` in JSON-LD. |
| 12 | Last reviewed date | `acf.last_updated_at` (date) | Set on every post on creation. Re-bump only on substantive refresh (>20% content change). Drives `Article.dateModified` + the "Reviewed [date]" badge. |
| 13 | Canonical URL | `acf.canonical_url` | Leave empty unless syndicating from another site. CMS constructs the right canonical automatically. |
| 14 | Robots | `acf.robots` | Leave empty (defaults to `index,follow`). Only set `noindex,nofollow` for thin / duplicate / utility content. |
| 15 | Read time | `acf.read_time_minutes` | Leave empty (auto-calculated at ~225 wpm). Only override to massage a social hook (e.g., a 6-min calc displayed as "5-min read"). |
| 16 | Topics | `blog_topic` (term IDs) | 2–4 terms. Reuse existing terms (`respite-care`, `family-caregivers`, `memory-care`, `paying-for-care`, `caregiver-stories`). Don't proliferate new ones casually. |
| 17 | Kind | `post_kind` (1 term) | `guide` for how-to/reference/pillar. `story` for narrative/case-study. Drives URL alias (`/handbooks/` vs `/caregivers/`). |
| 18 | Locations | `acf.locations` | Empty `[]` for national posts (renders apex + all cities). Populate only for city-targeted long-tail. |
| 19 | Internal links | (inline in `body`) | 3–5 per post. ≥1 to pillar, ≥1 to sibling cluster post. Anchor text = the destination's primary keyword. |
| 20 | External links | (inline in `body`) | 1–2 to high-authority sources (CDC, NIH, Alzheimer's Association, Medicare.gov, AARP). `target="_blank" rel="noopener"`. |

---

## 2. Body structure formula

Every post — pillar or cluster — uses this skeleton.

1. **Lede (first 150 words)** — answers the primary query in plain language within the first 60 words. This is "featured-snippet bait" — Google often lifts these into the answer box for `what is X` / `how do I X` queries.
2. **H2 sections** — 4–7 sections, each addressing a sub-question. Section headings should themselves read like real questions a user might search.
3. **At least one table or numbered list** — improves scannability and tends to win Pinterest/Google image rich results.
4. **FAQ block** — the `acf.faqs` repeater renders as an accordion at the bottom; auto-emits `FAQPage` JSON-LD. Treat FAQs as part of the body, not an afterthought.
5. **Closing CTA** — one sentence, one link. Internal (next pillar/cluster post) for informational posts; "find care" for transactional.

---

## 3. Pre-publish gates

Run these **before** flipping `status: draft` → `publish`.

- **Preflight script:** `BASE_URL=https://respitecare.ai scripts/preflight-check.sh` — fails the publish if heading hierarchy, alt tags, title/description length, or internal links are off.
- **Title length:** 10–70 characters (preflight enforces).
- **Meta description length:** 50–170 characters (preflight enforces).
- **Single H1:** the `title` is the only H1; never put `<h1>` in `body`.
- **Heading hierarchy:** no H3 without a preceding H2 in the same section.
- **All images have alt text:** check both hero and inline body images.
- **No placeholders:** preflight rejects `lorem`, `TODO`, `example.com`.
- **No emails with broken MX:** preflight resolves any `mailto:` and rejects bad domains.
- **Schema validates:** spot-check at https://validator.schema.org/ — the JSON-LD graph should contain `Article` + `BreadcrumbList` (+ `FAQPage` if `faqs` set) with no errors.

---

## 4. Post-publish

- **Search Console:** submit URL for indexing on publish day.
- **Schema validator:** re-run against the live URL.
- **Ahrefs / Semrush:** add to tracked URLs; queue a site audit weekly during the first 8 weeks.
- **Lighthouse SEO:** target 100. Anything below is a defect.

---

## 5. Quick reference: minimum REST payload

```json
{
  "title": "Primary Keyword Headline (50–60 chars)",
  "status": "draft",
  "post_kind": [149],
  "blog_topic": [152, 151],
  "acf": {
    "brand":  803,
    "author": 859,
    "reviewer": 872,
    "dek":    "One-sentence hook, different angle from meta_description.",
    "meta_title": "Primary Keyword | Modifier | RespiteCare.ai",
    "meta_description": "140–160 char description, primary keyword once, implicit CTA.",
    "hero_image": <media_id>,
    "body":   "<p>Lede answering the primary query in the first 60 words…</p><h2>…</h2>…",
    "faqs": [
      {"question": "Q1?", "answer": "A1 (40–90 words)"},
      {"question": "Q2?", "answer": "A2"}
    ],
    "last_updated_at": "YYYY-MM-DD",
    "locations": []
  }
}
```

(IDs above match the current respitecare.ai pool: brand=803, kind/guide=149, topic/respite-care=152, topic/family-caregivers=151, author/Anna=859, reviewer/Carol=872. Confirm with `scripts/wp-author.sh rest GET` before each new post in case IDs shifted.)
