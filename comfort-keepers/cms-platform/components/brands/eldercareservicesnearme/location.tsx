import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { ELDER_CARE_LOCATIONS } from "./location-data";
import { ElderCareAccessiblePalette } from "./palette";

import { ElderCareHero } from "@/components/all-components-sections/static/eldercare-hero";
import { ElderCareSigns } from "@/components/all-components-sections/static/eldercare-signs";
import { ElderCareServices } from "@/components/all-components-sections/services/eldercare-services";
import { ElderCareStats } from "@/components/all-components-sections/static/eldercare-stats";
import { ElderCareContact } from "@/components/all-components-sections/contact/eldercare-contact";
import { ElderCareInsights } from "@/components/all-components-sections/local-insights/eldercare-insights";
import { ElderCareFaq } from "@/components/all-components-sections/faq/eldercare-faq";
import { ElderCareCta } from "@/components/all-components-sections/static/eldercare-cta";

export async function ElderCareServicesLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !ELDER_CARE_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = ELDER_CARE_LOCATIONS[subdomain];

  const [services, faqs, posts] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId, subdomain),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
  ]);

  // Sort and filter posts to get a featured post if any
  const stories = posts.filter((p) => p.kindSlug === "story");
  const guides = posts.filter((p) => p.kindSlug === "guide");
  const allFeatured = [...stories, ...guides]
    .filter((p, i, arr) => arr.findIndex((x) => x.databaseId === p.databaseId) === i);
  const featuredPost = allFeatured.length > 0 ? allFeatured[0] : null;

  return (
    <main className="bg-white selection:bg-primary/10">
      <ElderCareAccessiblePalette />
      <ElderCareHero
        data={data}
        featuredPost={featuredPost}
      />
      <ElderCareSigns data={data} />
      <ElderCareServices services={services} data={data} />
      <ElderCareStats data={data} />
      <ElderCareContact location={location} brand={brand} data={data} />
      <ElderCareInsights posts={posts} data={data} />
      <ElderCareFaq faqs={faqs} data={data} />
      <ElderCareCta data={data} />
    </main>
  );
}
