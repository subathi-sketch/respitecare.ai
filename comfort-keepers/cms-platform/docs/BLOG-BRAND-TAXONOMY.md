# Blog Brand Taxonomy

A WordPress taxonomy (`blog_brand`) that mirrors the Brand CPT, so blog posts can be filtered server-side by brand via WPGraphQL.

## Why it exists

The `blog_post` CPT stores its brand association as an ACF `post_object` relationship (`brand`). WPGraphQL deliberately **does not** expose ACF relationship fields as `where:` filters on connections — meta queries are slow and the WPGraphQL team won't add them to core.

That meant a query like `blogPosts(where: { brand: 803 })` was not possible. The old loader fetched the 100 newest posts globally and filtered by `brandId` in JS — which returned **zero** posts for any brand whose posts weren't in the global top-100 by date. With 1,000+ posts spread across 9 brands, most brand pages showed nothing.

Solution: add a parallel taxonomy. Each post gets tagged with both:
- its existing ACF `brand` relationship (drives display logic, design tokens, etc.)
- a matching `blog_brand` taxonomy term (drives the GraphQL query)

The taxonomy term and the Brand CPT share a slug by convention. The query goes through the taxonomy's inverse `blogPosts` connection:

```graphql
query GetBlogPostsByBrand($termId: ID!, $after: String) {
  blogBrandTerm(id: $termId, idType: DATABASE_ID) {
    blogPosts(first: 100, after: $after, where: { status: PUBLISH }) {
      pageInfo { hasNextPage endCursor }
      nodes { ... }
    }
  }
}
```

## Where things live

| Thing | Location |
|---|---|
| Taxonomy registration | WP admin (CPT UI plugin). Slug `blog_brand`, attached to `blog_post`, `show_in_rest: true`, `show_in_graphql: true`, GraphQL names `blogBrandTerm` / `blogBrandTerms`. |
| Brand CPT → term ID map | `lib/wp/brand-term-map.ts` |
| Query | `lib/wp/queries/blog.ts` → `GET_BLOG_POSTS_BY_BRAND` |
| Loader | `lib/wp/blog-loader.ts` → `getBlogPostsForBrand` (paginates through all pages) |
| Backfill script | `scripts/backfill-blog-brand.py` |

## Onboarding a new brand

When you create a new Brand CPT record in WP:

1. **WP admin → Blog Posts → Brands → Add New Term.** Slug must exactly match the Brand CPT slug (e.g., `acme-care`). Name is whatever you want.
2. Find the new term's database ID (visible in the term edit URL: `tag_ID=170`).
3. Edit `lib/wp/brand-term-map.ts` and add the pair:
   ```ts
   export const BRAND_TO_BLOG_BRAND_TERM: Record<number, number> = {
     // ...existing
     961: 170,  // acme-care
   };
   ```
4. When authors create posts for this brand, they should select the matching `blog_brand` term in addition to the ACF brand field. (Future: auto-sync via a save_post hook.)

## Re-running the backfill

If posts get out of sync (manual edits in admin that skip the taxonomy field, or a new brand has a pile of pre-existing posts):

```bash
python3 scripts/backfill-blog-brand.py
```

Idempotent — skips posts that already have a `blog_brand` term assigned. Walks all blog posts via REST, reads each one's ACF `brand` value, assigns the corresponding term. Refreshes its JWT automatically (the WPGraphQL `login` mutation only mints 5-minute tokens).
