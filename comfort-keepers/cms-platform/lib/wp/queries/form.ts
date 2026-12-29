export const GET_FORM_BY_SLUG = /* GraphQL */ `
  query GetFormBySlug($slug: ID!) {
    form(id: $slug, idType: SLUG) {
      databaseId
      slug
      title
      formDetails {
        heading
        intro
        formEmbed
        noindex
        logo {
          node {
            sourceUrl
            altText
          }
        }
        colorPrimary
        colorPrimaryFg
        colorBackground
      }
    }
  }
`;
