import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { TWENTYFOUR_HOME_CARE_LOCATIONS } from "./location-data";

import { TwentyFourHomeCareHero } from "@/components/all-components-sections/static/twentyfourhomecare-hero";
import { TwentyFourHomeCareTimeline } from "@/components/all-components-sections/static/twentyfourhomecare-timeline";
import { TwentyFourHomeCareServices } from "@/components/all-components-sections/services/twentyfourhomecare-services";
import { TwentyFourHomeCarePillars } from "@/components/all-components-sections/static/twentyfourhomecare-pillars";
import { TwentyFourHomeCareContact } from "@/components/all-components-sections/contact/twentyfourhomecare-contact";
import { TwentyFourHomeCareInsights } from "@/components/all-components-sections/local-insights/twentyfourhomecare-insights";
import { TwentyFourHomeCareFaq } from "@/components/all-components-sections/faq/twentyfourhomecare-faq";
import { TwentyFourHomeCareCta } from "@/components/all-components-sections/static/twentyfourhomecare-cta";

export async function TwentyFourHomeCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !TWENTYFOUR_HOME_CARE_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = TWENTYFOUR_HOME_CARE_LOCATIONS[subdomain];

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
    <main className="bg-[#FCFCFD] selection:bg-primary/10">
      <TwentyFourHomeCareHero
        data={data}
        brand={brand}
        location={location}
        featuredPost={featuredPost}
      />
      <TwentyFourHomeCareTimeline data={data} />
      <TwentyFourHomeCareServices services={services} data={data} />
      <TwentyFourHomeCarePillars data={data} />
      <TwentyFourHomeCareContact location={location} brand={brand} data={data} />
      <TwentyFourHomeCareInsights posts={posts} data={data} />
      <TwentyFourHomeCareFaq faqs={faqs} data={data} />
      <TwentyFourHomeCareCta data={data} />
    </main>
  );
}
