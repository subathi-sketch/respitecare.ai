import type { Brand } from "@/lib/tenant/resolve-brand";
import type { BlogPostFull } from "@/lib/wp/blog-loader";

/**
 * Build a Schema.org JSON-LD graph for a blog post page.
 * Includes Article + Person (author) + Person (reviewer if any) +
 * Organization + WebPage + BreadcrumbList + ImageObject. Linked via @id.
 */
export function buildBlogPostSchema(opts: {
  brand: Brand;
  post: BlogPostFull;
  pageUrl: string;
  kindAlias: string;
}): object {
  const { brand, post, pageUrl, kindAlias } = opts;
  const isRespite = brand.domain === "respitecare.ai";
  const orgId = isRespite ? `https://${brand.domain}#organization` : `https://${brand.domain}/#organization`;
  const websiteId = isRespite ? `https://${brand.domain}#website` : `https://${brand.domain}/#website`;
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const imageId = post.heroImage ? `${pageUrl}#image` : null;

  const graph: object[] = [
    ...(isRespite ? [] : [{
      "@type": "Organization",
      "@id": orgId,
      name: brand.displayName,
      url: `https://${brand.domain}/`,
    }]),
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `https://${brand.domain}/`,
      name: isRespite ? "Respite care resources" : brand.displayName,
      publisher: { "@id": orgId },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `https://${brand.domain}/` },
        { "@type": "ListItem", position: 2, name: kindAlias, item: `https://${brand.domain}/${kindAlias}` },
        { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
      ],
    },
  ];

  if (imageId && post.heroImage) {
    graph.push({
      "@type": "ImageObject",
      "@id": imageId,
      url: new URL(post.heroImage.sourceUrl, pageUrl).href,
      contentUrl: new URL(post.heroImage.sourceUrl, pageUrl).href,
    });
  }

  const webpage: any = {
    "@type": "WebPage",
    "@id": webpageId,
    url: pageUrl,
    name: post.metaTitle || post.title,
    description: post.metaDescription || post.dek || undefined,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": articleId },
  };
  if (imageId) webpage.primaryImageOfPage = { "@id": imageId };
  if (post.reviewer) {
    webpage.reviewedBy = {
      "@type": "Person",
      name: post.reviewer.name,
      jobTitle: post.reviewer.role || undefined,
    };
  }
  graph.push(webpage);

  const author = post.author;
  const article: any = {
    "@type": "Article",
    "@id": articleId,
    headline: post.title,
    description: post.metaDescription || post.dek || undefined,
    inLanguage: "en-US",
    datePublished: post.date,
    dateModified: post.lastUpdatedAt || post.modified,
    mainEntityOfPage: { "@id": webpageId },
    publisher: { "@id": orgId },
  };
  if (imageId) article.image = { "@id": imageId };
  if (author) {
    article.author = {
      "@type": "Person",
      name: author.name,
      url: author.editorialUrl || undefined,
      description: author.role || undefined,
    };
  }
  graph.push(article);

  if (post.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faqs`,
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
