export const GET_BLOG_POSTS_BY_BRAND = /* GraphQL */ `
  query GetBlogPostsByBrand($termId: ID!, $after: String) {
    blogBrandTerm(id: $termId, idType: DATABASE_ID) {
      blogPosts(first: 100, after: $after, where: { status: PUBLISH }) {
        pageInfo { hasNextPage endCursor }
        nodes {
        databaseId
        title
        slug
        date
        modified
        postKinds {
          nodes {
            slug
            name
          }
        }
        blogTopics {
          nodes {
            slug
            name
          }
        }
        blogPostDetails {
          dek
          readTimeMinutes
          lastUpdatedAt
          metaTitle
          metaDescription
          canonicalUrl
          robots
          heroImage {
            node {
              sourceUrl
              altText
            }
          }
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
          author {
            nodes {
              ... on CmsAuthor {
                databaseId
                title
                slug
                authorDetails {
                  role
                  credentials
                  bio
                  editorialUrl
                  photo {
                    node {
                      sourceUrl
                      altText
                    }
                  }
                }
              }
            }
          }
          reviewer {
            nodes {
              ... on CmsAuthor {
                databaseId
                title
                authorDetails {
                  role
                  credentials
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

export const GET_BLOG_POST_BY_SLUG = /* GraphQL */ `
  query GetBlogPostBySlug($slug: ID!) {
    blogPost(id: $slug, idType: SLUG) {
      databaseId
      title
      slug
      date
      modified
      postKinds {
        nodes {
          slug
          name
        }
      }
      blogTopics {
        nodes {
          slug
          name
        }
      }
      blogPostDetails {
        dek
        body
        faqs {
          question
          answer
        }
        readTimeMinutes
        lastUpdatedAt
        metaTitle
        metaDescription
        canonicalUrl
        robots
        heroImage {
          node {
            sourceUrl
            altText
          }
        }
        ogImage {
          node {
            sourceUrl
            altText
          }
        }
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
        author {
          nodes {
            ... on CmsAuthor {
              databaseId
              title
              slug
              authorDetails {
                role
                credentials
                bio
                editorialUrl
                photo {
                  node {
                    sourceUrl
                    altText
                  }
                }
              }
            }
          }
        }
        reviewer {
          nodes {
            ... on CmsAuthor {
              databaseId
              title
              authorDetails {
                role
                credentials
              }
            }
          }
        }
      }
    }
  }
`;
