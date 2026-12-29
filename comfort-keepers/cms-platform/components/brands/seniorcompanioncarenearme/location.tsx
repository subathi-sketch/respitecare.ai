import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getTestimonialsForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { SENIOR_COMPANION_LOCATIONS } from "./location-data";

import { SeniorCompanionHero } from "@/components/all-components-sections/static/seniorcompanion-hero";
import { SeniorCompanionChoose } from "@/components/all-components-sections/static/seniorcompanion-choose";
import { SeniorCompanionMatrix } from "@/components/all-components-sections/static/seniorcompanion-matrix";
import { SeniorCompanionTimeline } from "@/components/all-components-sections/static/seniorcompanion-timeline";
import { SeniorCompanionPledge } from "@/components/all-components-sections/static/seniorcompanion-pledge";
import { SeniorCompanionInsights } from "@/components/all-components-sections/local-insights/seniorcompanion-insights";
import { SeniorCompanionServices } from "@/components/all-components-sections/services/seniorcompanion-services";
import { SeniorCompanionTestimonials } from "@/components/all-components-sections/testimonials/seniorcompanion-testimonials";
import { SeniorCompanionContact } from "@/components/all-components-sections/contact/seniorcompanion-contact";
import { SeniorCompanionFaq } from "@/components/all-components-sections/faq/seniorcompanion-faq";

export async function SeniorCompanionCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !SENIOR_COMPANION_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = SENIOR_COMPANION_LOCATIONS[subdomain];

  const [services, testimonials, faqs, posts] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId, subdomain),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
  ]);

  const cityLabel = data.cityLabel;
  const cityName = location?.addressLocality || cityLabel;
  const stateName = location?.state || location?.addressRegion || "";

  return (
    <main className="bg-stone-50/20">
      <SeniorCompanionHero hero={data.hero} cityLabel={cityLabel} />
      <SeniorCompanionChoose choose={data.choose} cityLabel={cityLabel} />
      <SeniorCompanionMatrix matrix={data.matrix} cityLabel={cityLabel} />
      <SeniorCompanionTimeline timeline={data.timeline} cityLabel={cityLabel} />
      <SeniorCompanionPledge pledge={data.pledge} cityLabel={cityLabel} />
      <SeniorCompanionInsights insights={data.insights} cityLabel={cityLabel} posts={posts} />
      <SeniorCompanionServices servicesData={data.services} cityLabel={cityLabel} services={services} />
      <SeniorCompanionTestimonials testimonialsData={data.testimonials} cityLabel={cityLabel} testimonials={testimonials} />
      <SeniorCompanionContact
        contact={data.contact}
        cityLabel={cityLabel}
        location={location}
        brand={brand}
        cityName={cityName}
        stateName={stateName}
      />
      <SeniorCompanionFaq faq={data.faq} cityLabel={cityLabel} faqs={faqs} />
    </main>
  );
}
