export const GET_LOCATIONS_BY_BRAND = /* GraphQL */ `
  query GetLocationsByBrand {
    locations(first: 200) {
      nodes {
        databaseId
        slug
        title
        locationDetails {
          locationSlug
          city
          state
          phone
          email
          streetAddress
          addressLocality
          addressRegion
          postalCode
          externalLink
          chatbotId
          formData
          privacyPolicyBodyHtml
          termsBody
          privacyUpdatedAt
          termsLastUpdated
          seoKeywords
          metaTitlePrefix
          brand {
            nodes {
              ... on Brand {
                databaseId
              }
            }
          }
        }
      }
    }
  }
`;
