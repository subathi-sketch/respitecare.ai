import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getFaqsForBrand } from "@/lib/wp/content-loader";
import { hasUnverifiedAvailability } from "@/lib/brands/respitecare";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { RESPITE_CARE_LOCATIONS } from "./location-data";

import { RespiteCareHero } from "@/components/all-components-sections/static/respitecare-hero";
import { RespiteCareStory } from "@/components/all-components-sections/static/respitecare-story";
import { RespiteCareAdvantage } from "@/components/all-components-sections/static/respitecare-advantage";
import { RespiteCareContact } from "@/components/all-components-sections/contact/respitecare-contact";
import { RespiteCareInsights } from "@/components/all-components-sections/local-insights/respitecare-insights";
import { RespiteCareFaq } from "@/components/all-components-sections/faq/respitecare-faq";

export async function RespiteCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !RESPITE_CARE_LOCATIONS[subdomain]) {
    notFound();
  }
  
  const data = RESPITE_CARE_LOCATIONS[subdomain];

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
      <RespiteCareHero data={data} phone={location?.phone || brand.contactPhone} />
      <RespiteCareStory data={data} />
      <RespiteCareAdvantage data={data} />
      <RespiteCareContact location={location} brand={brand} data={data} />
      <RespiteCareInsights data={data} posts={recentPosts} />
      <RespiteCareFaq faqs={faqs.filter((faq) => !hasUnverifiedAvailability(faq.answer))} data={data} />
    </main>
  );
}
