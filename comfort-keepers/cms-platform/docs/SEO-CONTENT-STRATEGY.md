# SEO Content Strategy — respitecare.ai

The CMS already handles the technical SEO surface (JSON-LD, canonical, OG, FAQPage schema, E-E-A-T fields). This doc covers the **content strategy** that drives traffic into it: what to write, in what order, and how the pieces link together.

Scope of v1: apex domain (`respitecare.ai`) only. City-scoped (`memphis.respitecare.ai`, etc.) is a follow-up.

---

## 1. Brand context

| Setting | Value |
|---|---|
| Primary brand | `respitecare.ai` (WP brand post ID **803**) |
| Tagline | "Supporting family caregivers" |
| URL aliases | `story` → `/caregivers`, `guide` → `/handbooks` |
| Audience | Adult-child family caregivers (35–65) of an aging parent; secondary: spouse caregivers |
| Search-intent center of gravity | Informational + decision-stage queries around respite care, dementia care, caregiver burnout |

---

## 2. Keyword universe (head terms)

Four intent buckets. The team should plug each into Ahrefs/Semrush and pull volume + KD; the ones below are the starting set we believe rank.

### Service-defining (top-of-funnel, informational)
- respite care
- what is respite care
- in-home respite care
- home care services
- senior home care
- 24/7 home care
- live-in caregiver

### Condition-led (informational, often YMYL)
- dementia home care
- Alzheimer's care at home
- post-surgery home care
- hospice respite care
- Parkinson's home care at home
- stroke recovery home care

### Decision-stage (comparison + transactional)
- how much does respite care cost
- respite care vs adult day care
- Medicare respite care coverage
- does Medicare cover home care
- choosing a home care agency
- home care agency checklist
- questions to ask a home care agency

### Caregiver-support (emotional, retention-driving)
- caregiver burnout signs
- family caregiver guide
- signs you need respite care
- caregiver self-care
- caregiver guilt
- sibling caregiver disagreement

---

## 3. Topic clusters

Four pillar pages, each linked to 6–8 cluster posts. Pillars are `post_kind: guide`. Cluster posts are a mix of `guide` (how-to) and `story` (narrative/case study).

### Cluster 1 — What is respite care?
**Pillar:** *What Is Respite Care? A Family Caregiver's Guide* (`/handbooks/what-is-respite-care`)

Cluster posts:
- How much does respite care cost in 2026?
- Respite care vs. adult day care: which is right for your family?
- Does Medicare cover respite care? Coverage explained
- The four types of respite care, compared
- How to find a respite care provider in your area
- Conversation script: starting respite care with a reluctant parent

### Cluster 2 — Dementia home care
**Pillar:** *Dementia Home Care: A Family Caregiver's Complete Guide* (`/handbooks/dementia-home-care`)

Cluster posts:
- Early signs your parent has dementia (and what to do next)
- How to dementia-proof a home: room-by-room checklist
- Communicating with a parent who has dementia: 12 techniques that work
- Sundowning: why it happens and how to ease it
- Memory care vs. in-home dementia care: choosing between them
- When to consider memory care: 9 signals to watch for

### Cluster 3 — Family caregiver survival guide
**Pillar:** *The Family Caregiver Survival Guide* (`/handbooks/family-caregiver-survival-guide`)

Cluster posts:
- 11 signs of caregiver burnout (and what helps)
- Setting boundaries as a family caregiver without guilt
- How siblings can share caregiving fairly (with templates)
- Financial planning for family caregivers: a starter kit
- The legal documents every family caregiver needs
- Caregiver self-care that actually fits a 16-hour day

### Cluster 4 — Choosing a home care agency
**Pillar:** *How to Choose a Home Care Agency: The Complete Checklist* (`/handbooks/choosing-a-home-care-agency`)

Cluster posts:
- 23 questions to ask before hiring a home care agency
- 7 red flags when interviewing a home care provider
- Home care licensing and certifications explained
- How to transition from one home care agency to another
- Home care costs by region: what to expect
- Independent caregiver vs. agency: the trade-offs

---

## 4. Search intent map

Tag each post with intent. Drives both writing tone and CTA placement.

| Intent | Body tone | Primary CTA |
|---|---|---|
| `informational` | Educational, citation-heavy, no hard sell | Internal link to next-step pillar/cluster post |
| `comparison` | Even-handed, table-driven, addresses objections | Link to relevant agency-selection content |
| `transactional` | Action-oriented, includes "what to do today" | "Find care near you" CTA (city subdomain page) |

Rough intent distribution per pillar: pillars are always **informational**; clusters split ~60% informational, ~25% comparison, ~15% transactional.

---

## 5. Editorial calendar — first 8 weeks

Two posts per week (one of each cadence: pillar progress + cluster). Total = **16 posts**.

| Wk | Pillar piece | Cluster piece | Topics tagged |
|---|---|---|---|
| 1 | *What Is Respite Care?* (Pillar 1) | How much does respite care cost in 2026? | respite-care, paying-for-care |
| 2 | Respite care vs. adult day care | Does Medicare cover respite care? | respite-care, paying-for-care |
| 3 | The four types of respite care | How to find a respite care provider | respite-care, family-caregivers |
| 4 | *Dementia Home Care* (Pillar 2) | Early signs your parent has dementia | memory-care, family-caregivers |
| 5 | How to dementia-proof a home | Communicating with a parent who has dementia | memory-care |
| 6 | Sundowning: why and what helps | Memory care vs. in-home dementia care | memory-care, respite-care |
| 7 | *Family Caregiver Survival Guide* (Pillar 3) | 11 signs of caregiver burnout | family-caregivers |
| 8 | Setting boundaries without guilt | How siblings can share caregiving | family-caregivers, caregiver-stories |

Pillar 4 (*Choosing a Home Care Agency*) kicks off in week 9.

The Ahrefs volume / KD / search-volume columns are intentionally not filled — the content team should populate them as the calendar is finalized. Reject any post the calendar predicts will get <200 monthly searches **unless** it's a pillar (pillars exist for cluster structure, not search volume directly).

---

## 6. Internal linking rules

Internal linking is the highest-ROI on-page lever this CMS already supports for free. Hard rules:

1. **Cluster → pillar:** every cluster post must link to its pillar within the first 200 words. Anchor text = the pillar's primary keyword.
2. **Pillar → cluster:** every pillar must link *inline* (not just in a "related reading" list) to **at least 4** of its cluster posts. Anchor text uses the cluster post's primary keyword variant.
3. **Sibling links:** each post links to 1–2 *sibling* cluster posts (same cluster) where the connection is natural.
4. **Cross-cluster:** when a topic genuinely overlaps (e.g., a dementia post that touches respite costs), 1 link across clusters is encouraged. More than 1 is usually a sign the post is unfocused.
5. **No "click here":** anchor text always carries the target's primary keyword.
6. **Outbound:** 1–2 outbound links per post to authoritative sources (CDC, NIH, Alzheimer's Association, Medicare.gov, AARP). `rel="noopener"`, `target="_blank"`. This is a trust signal, not a leak.

The `blog_topic` taxonomy on each post automatically produces a "Related posts" rail at the bottom — but that's an *augment* to inline links, not a replacement.

---

## 7. E-E-A-T tactics specific to this CMS

YMYL ("Your Money or Your Life") content — and senior care is squarely YMYL — needs explicit trust signals. The CMS exposes all four E-E-A-T levers via existing ACF fields:

| Lever | Field | Discipline |
|---|---|---|
| **Experience** | `acf.author` → `authorDetails.bio` | Author bio must include relevant lived/professional experience. |
| **Expertise** | `acf.author` → `authorDetails.credentials` | Show letters (RN, MSN, NCCDP, MSW, CDP). Currently: Carol Bradley Bursack has NCCDP-certified. |
| **Authoritativeness** | `acf.author` → `authorDetails.editorialUrl` | Each author needs a public bio page; the schema cites it via `Article.author.url`. |
| **Trust** | `acf.reviewer` + `acf.last_updated_at` | Every YMYL post has a clinical/expert *reviewer* + visible "Reviewed [date]" badge. Reviewer drives `WebPage.reviewedBy` in JSON-LD. |

**Author / reviewer assignment heuristic for v1 (current pool):**

| Topic type | Author | Reviewer |
|---|---|---|
| Dementia / Alzheimer's clinical | Anna Nichols (859) | Carol Bradley Bursack (872) — NCCDP-certified |
| Caregiver emotional / practical | Carol Bradley Bursack (872) | Anna Nichols (859) |
| Cost / Medicare / paying-for-care | Anna Nichols (859) | *Needs a financial-savvy reviewer added — flag for backlog* |
| Agency selection / process | Anna Nichols (859) | Carol Bradley Bursack (872) |

Gap to close in v1.1: add at least one RN-credentialed author and one financial-planner-credentialed reviewer.

---

## 8. Publishing discipline

- **Drafts before publish** — every post is created `status: draft`, reviewed by a second person, then flipped to `publish`.
- **Preflight gates publish** — `BASE_URL=https://respitecare.ai scripts/preflight-check.sh` must pass before the post goes live. It enforces single H1, heading hierarchy, alt tags, title/description length, no broken internal links.
- **Last-updated honesty** — when refreshing a post (>20% content rewrite), bump `acf.last_updated_at` to today. Don't bump it for typo fixes; Google now ranks bumping-without-substance as a negative signal.
- **Search Console** — submit each new post's URL on publish day; queue an Ahrefs/Semrush site audit weekly during the first 8 weeks.
- **Indexation discipline** — only set `acf.robots: noindex,nofollow` on thin or duplicate content. Default (`index,follow`) is correct for everything else.

---

## 9. Out of scope (parked for later)

- City-scoped pages — wait until apex pillar pattern proves out.
- `Service` schema + "find care near you" CTAs on transactional posts — needs `service` CPT wiring.
- Backlink and outreach plan — separate marketing workstream.
- Multi-brand SEO (trustedcomfortcare.com etc.) — those brands don't have blog routes wired yet.
