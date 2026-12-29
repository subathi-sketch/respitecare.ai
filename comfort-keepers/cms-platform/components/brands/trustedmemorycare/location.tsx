import { notFound } from "next/navigation";
import { TrustedMemoryCareTheme } from "./theme";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { TRUSTED_MEMORY_CARE_LOCATIONS } from "./location-data";

import { MemoryCareHero } from "@/components/all-components-sections/static/memorycare-hero";
import { MemoryCareStory } from "@/components/all-components-sections/static/memorycare-story";
import { MemoryCareAdvantage } from "@/components/all-components-sections/static/memorycare-advantage";
import { MemoryCareContact } from "@/components/all-components-sections/contact/memorycare-contact";
import { MemoryCareInsights } from "@/components/all-components-sections/local-insights/memorycare-insights";
import { MemoryCareFaq } from "@/components/all-components-sections/faq/memorycare-faq";

export async function TrustedMemoryCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !TRUSTED_MEMORY_CARE_LOCATIONS[subdomain]) {
    notFound();
  }
  
  const data = TRUSTED_MEMORY_CARE_LOCATIONS[subdomain];

  const [faqs, posts] = await Promise.all([
    getFaqsForBrand(brand.databaseId, subdomain),
    getBlogPostsForBrand(brand.databaseId, { subdomain, strictLocation: true }),
  ]);

  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides].filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);
  const recentPosts = allFeatured;

  return (
    <main>
      <TrustedMemoryCareTheme />
      <MemoryCareHero data={data} phone={location?.phone || brand.contactPhone} />
      <MemoryCareStory data={data} />
      <MemoryCareAdvantage data={data} />
      <MemoryCareContact location={location} brand={brand} data={data} />
      <MemoryCareInsights data={data} posts={recentPosts} />
      <MemoryCareFaq faqs={faqs} data={data} />
    </main>
  );
}
