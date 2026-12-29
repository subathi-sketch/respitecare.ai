import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getTestimonialsForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { COMFORT_CARE_LOCATIONS } from "./location-data";

import { ComfortCareHero } from "@/components/all-components-sections/static/comfortcare-hero";
import { ComfortCareAdvantage } from "@/components/all-components-sections/static/comfortcare-advantage";
import { ComfortCareCompanionship } from "@/components/all-components-sections/static/comfortcare-companionship";
import { ComfortCarePersonal } from "@/components/all-components-sections/static/comfortcare-personal";
import { ComfortCareServices } from "@/components/all-components-sections/services/comfortcare-services";
import { ComfortCareTestimonials } from "@/components/all-components-sections/testimonials/comfortcare-testimonials";
import { ComfortCareInsights } from "@/components/all-components-sections/local-insights/comfortcare-insights";
import { ComfortCareFaq } from "@/components/all-components-sections/faq/comfortcare-faq";
import { ComfortCareContact } from "@/components/all-components-sections/contact/comfortcare-contact";

export async function ComfortCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !COMFORT_CARE_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = COMFORT_CARE_LOCATIONS[subdomain];

  const [services, testimonials, faqs, posts] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId, subdomain),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
  ]);

  return (
    <main>
      <ComfortCareHero data={data} brand={brand} />
      <ComfortCareAdvantage data={data} />
      <ComfortCareCompanionship data={data} />
      <ComfortCarePersonal data={data} />
      <ComfortCareServices services={services} data={data} />
      <ComfortCareTestimonials testimonials={testimonials} data={data} />
      <ComfortCareContact location={location} brand={brand} data={data} />
      <ComfortCareInsights posts={posts} data={data} />
      <ComfortCareFaq faqs={faqs} data={data} />
    </main>
  );
}
