/**
 * Brand CPT databaseId → blog_brand taxonomy term databaseId.
 *
 * The blog_brand taxonomy was added so posts can be filtered server-side by
 * brand via the term's inverse `blogPosts` connection in WPGraphQL (the ACF
 * `brand` relationship field is not exposed as a `where:` arg).
 *
 * Onboarding a brand: create the Brand CPT, create a matching blog_brand
 * term in WP admin (Blog Posts → Brands), add the pair here.
 */
export const BRAND_TO_BLOG_BRAND_TERM: Record<number, number> = {
  803: 159, // respitecare-ai
  948: 160, // veteranshomecare
  956: 161, // trustedseniorcarenearme-com
  951: 162, // trustedmemorycare-com
  955: 163, // seniorcompanioncarenearme-com
  954: 164, // eldercareservicesnearme-com
  947: 165, // comfortcare
  953: 166, // 24homecarenearme-com
  804: 167, // localhost-dev
};
