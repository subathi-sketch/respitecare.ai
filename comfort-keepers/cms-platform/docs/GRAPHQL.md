# Reading blog data via WPGraphQL

Companion doc to [`AUTHORING.md`](./AUTHORING.md) (which covers writes). This one covers reads — the GraphQL queries the cms-platform Next.js app uses, plus how you'd run them yourself for tooling, debugging, or new UI features.

---

## 1. Endpoint

- **Endpoint:** `https://www.blog.aimarketingtechnology.com/graphql`
- All queries — read or write — go to this one URL via HTTP POST with `Content-Type: application/json` and a JSON body of `{ "query": "...", "variables": { ... } }`.
- Interactive exploration: in WP admin, top toolbar → **"GraphiQL IDE"** (already authenticated as the logged-in user).

---

## 2. Auth

### Public reads — no auth

All published blog content is exposed without any header:

```bash
curl -s "https://www.blog.aimarketingtechnology.com/graphql" \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ blogPosts(first: 3) { nodes { title slug } } }"}'
```

This is what the Next.js app does at build/runtime. No credentials in `lib/wp/client.ts` because there are none to send.

### Authenticated operations — JWT bearer

You need a JWT when:
- **Writing** — `createBlogPost`, `updateBlogPost`, `deleteBlogPost`, taxonomy mutations, media uploads.
- **Reading restricted fields** — drafts, private posts, user email/role data, ACF fields gated by capability.
- **Querying `viewer`** — that resolver only returns data when a user is logged in.

Auth flow:

```
┌──────────────┐ 1. login(username, password)         ┌──────────────┐
│  Your app    │ ─────────────────────────────────▶  │   WPGraphQL  │
│  / script    │                                       │  + JWT plugin │
│              │ ◀───── { authToken, refreshToken } ── │              │
│              │                                       └──────────────┘
│              │
│              │ 2. <every subsequent request>
│              │    Authorization: Bearer <authToken>
│              │ ─────────────────────────────────▶
│              │
│              │ <after 5 min>
│              │ 3. refreshJwtAuthToken(refreshToken)
│              │ ─────────────────────────────────▶
│              │ ◀───── { authToken } (new) ─────────
└──────────────┘
```

### 2.1 The `login` mutation

```graphql
mutation Login($u: String!, $p: String!) {
  login(input: { username: $u, password: $p }) {
    authToken
    refreshToken
    user {
      id
      name
      roles { nodes { name } }
    }
  }
}
```

Variables:
```json
{ "u": "cms-api", "p": "<the cms-api password>" }
```

Response:
```json
{
  "data": {
    "login": {
      "authToken": "eyJ0eXAiOiJKV1Q...Xy1dSv6K1b98",
      "refreshToken": "eyJ0eXAiOiJKV1Q...KaNEnAYUoMM",
      "user": { "id": "dXNlcjoxMQ==", "name": "CMS API", "roles": { "nodes": [{ "name": "editor" }] } }
    }
  }
}
```

- `authToken` — 5-minute TTL. Send as `Authorization: Bearer <authToken>` on every authenticated request.
- `refreshToken` — 1-year TTL. Keep in a secret store. Used to mint new `authToken`s.

### 2.2 Refreshing an expired auth token

```graphql
mutation Refresh($t: String!) {
  refreshJwtAuthToken(input: { jwtRefreshToken: $t }) {
    authToken
  }
}
```

Variables: `{ "t": "<refreshToken>" }`. Use the new `authToken` from here on.

### 2.3 Using the token

Pass `Authorization: Bearer <authToken>` on every authenticated call:

```bash
curl -s "https://www.blog.aimarketingtechnology.com/graphql" \
  -H "Authorization: Bearer $JWT" \
  -H 'Content-Type: application/json' \
  -d '{"query":"{ viewer { name email roles { nodes { name } } } }"}'
```

The same JWT also works against the WP REST API (`/wp-json/wp/v2/*`) — the JWT plugin attaches itself there too.

### 2.4 Don't roll your own — use `scripts/wp-author.sh`

The shell helper in `comfort-keepers/cms-platform/scripts/wp-author.sh` handles all of this transparently:

```bash
# Reads .env.local, mints a JWT on first use, caches to .wp-author-token,
# auto-refreshes when expired. Same token works for REST + GraphQL.
scripts/wp-author.sh gql '{"query":"{ viewer { name } }"}'
scripts/wp-author.sh whoami                                   # convenience wrapper
scripts/wp-author.sh login                                    # force-refresh
```

One-time setup for it (env vars in `.env.local`) is documented in [`SETUP.md`](./SETUP.md). Secrets for production deploy live in Google Secret Manager (`cms-platform-wp-api-pass` in `wigoh-481303`).

---

## 2. The data model

A blog post has these associations:

```
blogPost (CPT)
├── post_kind taxonomy  ← exactly one term: story | guide  (drives URL alias)
├── blog_topic taxonomy ← zero-to-many: caregiver-stories, memory-care, etc.  (drives chips, filter UI, topic archives)
└── blogPostDetails (ACF)
    ├── brand          → exactly one Brand record (scopes which site renders it)
    ├── author         → exactly one CmsAuthor (the byline)
    ├── reviewer       → optional CmsAuthor (E-E-A-T "Reviewed by")
    ├── locations      → zero-to-many Location records (empty = apex + every city; non-empty = city subdomains only)
    ├── dek, body, faqs, heroImage, ogImage, readTimeMinutes, lastUpdatedAt
    └── metaTitle, metaDescription, canonicalUrl, robots
```

All of the right-hand-side records (Brand, CmsAuthor, Location) are post_object references — they're WP posts of other CPTs and have their own GraphQL types.

---

## 3. List blog posts (paginated)

The primary query the Next.js app runs. Lives in [`lib/wp/queries/blog.ts`](../lib/wp/queries/blog.ts) as `GET_BLOG_POSTS_BY_BRAND`.

```graphql
query GetBlogPosts {
  blogPosts(first: 200, where: { status: PUBLISH }) {
    nodes {
      databaseId
      title
      slug
      date
      modified

      # post_kind (story / guide)
      postKinds {
        nodes { slug name }
      }

      # blog_topic (caregiver-stories, memory-care, etc.)
      blogTopics {
        nodes { slug name }
      }

      # ACF fields
      blogPostDetails {
        dek
        readTimeMinutes
        lastUpdatedAt
        heroImage {
          node { sourceUrl altText }
        }

        # Brand scope
        brand {
          nodes {
            ... on Brand {
              databaseId
              brandDetails { domain displayName }
            }
          }
        }

        # Location scope (empty = brand-wide)
        locations {
          nodes {
            ... on Location { databaseId slug }
          }
        }

        # Byline
        author {
          nodes {
            ... on CmsAuthor {
              databaseId
              title
              slug
              authorDetails {
                role
                credentials
                photo { node { sourceUrl altText } }
              }
            }
          }
        }
      }
    }
  }
}
```

### Filter client-side

WPGraphQL doesn't support filtering on ACF fields out of the box, so the loader filters in-memory after the fetch:

```ts
// from lib/wp/blog-loader.ts
return all.filter((p) => {
  if (p.brandId !== brandId) return false;
  if (options.kindSlug && p.kindSlug !== options.kindSlug) return false;
  if (!matchesLocationScope(p, options.subdomain)) return false;
  if (options.topicSlug && !p.topics.some((t) => t.slug === options.topicSlug)) return false;
  return true;
});
```

For the brand's apex domain, location scope filters to posts with empty `locations`. For a city subdomain like `memphis.respitecare.ai`, it includes posts where `locations` is empty OR contains `memphis`.

---

## 4. Single post by slug

Lives as `GET_BLOG_POST_BY_SLUG` in the same file. Add the heavy fields (body, faqs, SEO overrides) that the list query skips.

```graphql
query GetBlogPostBySlug($slug: ID!) {
  blogPost(id: $slug, idType: SLUG) {
    databaseId
    title
    slug
    date
    modified

    postKinds  { nodes { slug name } }
    blogTopics { nodes { slug name } }

    blogPostDetails {
      dek
      body
      faqs { question answer }
      readTimeMinutes
      lastUpdatedAt

      heroImage { node { sourceUrl altText } }
      ogImage   { node { sourceUrl altText } }

      metaTitle
      metaDescription
      canonicalUrl
      robots

      brand     { nodes { ... on Brand { databaseId } } }
      locations { nodes { ... on Location { databaseId slug } } }

      author {
        nodes {
          ... on CmsAuthor {
            databaseId title slug
            authorDetails { role credentials bio editorialUrl photo { node { sourceUrl altText } } }
          }
        }
      }

      reviewer {
        nodes {
          ... on CmsAuthor {
            databaseId title
            authorDetails { role credentials }
          }
        }
      }
    }
  }
}
```

Pass `{ "slug": "the-morning-i-let-myself-sleep-in" }` as variables.

---

## 5. Topics, kinds, brands, locations

Each association type is its own GraphQL collection:

```graphql
# All blog_topic terms with how many posts use each
{
  blogTopics(first: 50) {
    nodes { databaseId name slug count description }
  }
}

# All post_kind terms (just "story" and "guide" right now)
{
  postKinds(first: 50) {
    nodes { name slug count }
  }
}

# All Brand records
{
  brands(first: 50) {
    nodes {
      databaseId
      title
      brandDetails {
        domain
        displayName
        legalBusinessName
        contactPhone
        contactEmail
        smsProgramName
        smsUseCase
        contactFormEmbed
      }
    }
  }
}

# All Location records (city subdomains)
{
  locations(first: 200) {
    nodes {
      databaseId
      title
      slug
      locationDetails {
        city
        state
        phone
        email
        addressLocality
        brand { nodes { ... on Brand { databaseId } } }
      }
    }
  }
}
```

---

## 6. Topic archives — pattern used in `/topics/[slug]`

To render all posts tagged with a topic, query all posts then filter — same as how the loader works:

```graphql
{
  blogPosts(first: 200, where: { status: PUBLISH }) {
    nodes {
      databaseId title slug
      postKinds  { nodes { slug } }
      blogTopics { nodes { slug } }
      blogPostDetails {
        dek
        heroImage { node { sourceUrl } }
        brand { nodes { ... on Brand { databaseId } } }
      }
    }
  }
}
```

Then in your code:

```ts
const posts = data.blogPosts.nodes
  .filter(p => p.blogPostDetails.brand.nodes[0]?.databaseId === currentBrandId)
  .filter(p => p.blogTopics.nodes.some(t => t.slug === topicSlug));
```

There's a `getTopicsForBrand()` helper in `lib/wp/blog-loader.ts` that returns the topics with `count > 0` on the current brand — that's what drives the filter pill row.

---

## 7. Limits + gotchas

| Behavior | Why | Workaround |
|---|---|---|
| `first: 200` ceiling | WPGraphQL caps connection sizes for safety. | Use cursor pagination (`endCursor` from `pageInfo`) if you exceed this. |
| ACF select / post_object fields return arrays | WPGraphQL-for-ACF normalizes everything to `nodes[]`. | The loaders use `firstOf<T>()` (in `lib/wp/client.ts`) to grab the first element. |
| Empty `locations` means "everywhere" | We picked this convention — empty=brand-wide, non-empty=restricted. | Apply this rule in your filter logic; the existing loader does it. |
| Fetches are cached server-side | Next.js `fetch()` revalidates every 600s in prod, 0s in dev. | Restart the dev server after WP changes if you need them immediately. |
| Introspection is off in prod | The WP install disables `__schema` queries to non-admins. | Use the GraphiQL IDE inside WP admin to explore the schema (authenticated). |

---

## 8. Where the queries live in code

| Query | File |
|---|---|
| List posts by brand | [`lib/wp/queries/blog.ts`](../lib/wp/queries/blog.ts) `GET_BLOG_POSTS_BY_BRAND` |
| Single post by slug | [`lib/wp/queries/blog.ts`](../lib/wp/queries/blog.ts) `GET_BLOG_POST_BY_SLUG` |
| Brand resolver | [`lib/wp/queries/brand.ts`](../lib/wp/queries/brand.ts) `GET_BRAND_BY_DOMAIN` |
| Locations | [`lib/wp/queries/location.ts`](../lib/wp/queries/location.ts) `GET_LOCATIONS_BY_BRAND` |
| Service/Testimonial/FAQ | [`lib/wp/queries/content.ts`](../lib/wp/queries/content.ts) |

The loaders that wrap these queries and apply scoping live in `lib/wp/blog-loader.ts`, `lib/wp/location-loader.ts`, `lib/wp/content-loader.ts`, and `lib/tenant/resolve-brand.ts`. Most UI code shouldn't touch the raw queries — call the loader functions instead.

---

## 9. Quick recipes

### "Show me all posts tagged Memory Care for the respitecare.ai brand"

```bash
scripts/wp-author.sh gql '{
  "query": "{ blogPosts(first: 50) { nodes { title slug blogTopics { nodes { slug } } blogPostDetails { brand { nodes { ... on Brand { brandDetails { domain } } } } } } } }"
}' | jq '.data.blogPosts.nodes[] | select(.blogPostDetails.brand.nodes[0].brandDetails.domain == "respitecare.ai") | select(.blogTopics.nodes | any(.slug == "memory-care")) | {title, slug}'
```

### "How many posts are scoped to Memphis specifically?"

```bash
scripts/wp-author.sh gql '{
  "query": "{ blogPosts(first: 200) { nodes { title blogPostDetails { locations { nodes { ... on Location { slug } } } } } } }"
}' | jq '[.data.blogPosts.nodes[] | select(.blogPostDetails.locations.nodes | any(.slug == "memphis"))] | length'
```

### "What topics does respitecare.ai actually use?"

```bash
scripts/wp-author.sh gql '{
  "query": "{ blogTopics(first: 50) { nodes { name slug count } } }"
}' | jq '.data.blogTopics.nodes[] | select(.count > 0)'
```

(Note: `count` is global across all brands. To get per-brand topic counts, run the posts query and aggregate in-memory.)
