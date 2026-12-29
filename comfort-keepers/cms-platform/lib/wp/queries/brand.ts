export const GET_BRAND_BY_DOMAIN = /* GraphQL */ `
  query GetBrandByDomain {
    brands(first: 200) {
      nodes {
        databaseId
        title
        brandDetails {
          domain
          displayName
          tagline
          contactPhone
          contactEmail
          colorPrimary
          colorPrimaryFg
          colorAccent
          colorBackground
          colorSurface
          colorSurfaceMuted
          colorText
          colorTextMuted
          colorBorder
          fontDisplay
          fontBody
          hDisplaySize
          h1Size
          h2Size
          h3Size
          h4Size
          bodyLg
          bodyMd
          bodySm
          spaceXs
          spaceSm
          spaceMd
          spaceLg
          spaceXl
          space2xl
          radiusSm
          radiusMd
          radiusLg
          containerLg
          buttonVariants {
            variantName
            bg
            textColor
            hoverBg
          }
          legalBusinessName
          addressStreet
          addressCity
          addressRegion
          addressPostal
          addressCountry
          supportEmail
          smsProgramName
          smsUseCase
          smsFrequency
          smsOptInMethod
          smsOfflineFlow
          smsSampleMessages {
            text
          }
          privacyPolicyBody
          termsBody
          privacyUpdatedAt
          termsUpdatedAt
          contactFormEmbed
          logo {
            node {
              sourceUrl
            }
          }
          logoDark {
            node {
              sourceUrl
            }
          }
          favicon {
            node {
              sourceUrl
            }
          }
          ogImageDefault {
            node {
              sourceUrl
            }
          }
          headerMenu {
            nodes {
              ... on CmsMenu {
                databaseId
                title
                menuDetails {
                  items {
                    label
                    url
                    target
                  }
                }
              }
            }
          }
          footerMenu {
            nodes {
              ... on CmsMenu {
                databaseId
                title
                menuDetails {
                  items {
                    label
                    url
                    target
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;
