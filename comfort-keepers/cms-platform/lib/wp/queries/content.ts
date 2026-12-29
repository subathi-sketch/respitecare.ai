export const GET_SERVICES = /* GraphQL */ `
  query GetServices {
    services(first: 100, where: { status: PUBLISH }) {
      nodes {
        databaseId
        title
        slug
        serviceDetails {
          icon
          summary
          displayOrder
          features {
            text
          }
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

export const GET_TESTIMONIALS = /* GraphQL */ `
  query GetTestimonials {
    testimonials(first: 100, where: { status: PUBLISH }) {
      nodes {
        databaseId
        title
        testimonialDetails {
          quote
          authorName
          authorRole
          location
          displayOrder
        }
      }
    }
  }
`;

export const GET_FAQS = /* GraphQL */ `
  query GetFaqs {
    faqs(first: 100, where: { status: PUBLISH }) {
      nodes {
        databaseId
        title
        faqDetails {
          question
          answer
          displayOrder
          brand {
            nodes {
              ... on Brand {
                databaseId
              }
            }
          }
          locations {
            nodes {
              ... on Location {
                databaseId
                slug
              }
            }
          }
        }
      }
    }
  }
`;
