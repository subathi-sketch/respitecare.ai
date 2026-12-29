import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getTestimonialsForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { TRUSTED_SENIOR_LOCATIONS } from "./location-data";

import { TrustedSeniorHero } from "@/components/all-components-sections/static/trustedsenior-hero";
import { TrustedSeniorChoose } from "@/components/all-components-sections/static/trustedsenior-choose";
import { TrustedSeniorPillars } from "@/components/all-components-sections/static/trustedsenior-pillars";
import { TrustedSeniorPackages } from "@/components/all-components-sections/static/trustedsenior-packages";
import { TrustedSeniorPromise } from "@/components/all-components-sections/static/trustedsenior-promise";
import { TrustedSeniorInsights } from "@/components/all-components-sections/local-insights/trustedsenior-insights";
import { TrustedSeniorServices } from "@/components/all-components-sections/services/trustedsenior-services";
import { TrustedSeniorTestimonials } from "@/components/all-components-sections/testimonials/trustedsenior-testimonials";
import { TrustedSeniorContact } from "@/components/all-components-sections/contact/trustedsenior-contact";
import { TrustedSeniorFaq } from "@/components/all-components-sections/faq/trustedsenior-faq";

export async function TrustedSeniorCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !TRUSTED_SENIOR_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = TRUSTED_SENIOR_LOCATIONS[subdomain];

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
      <TrustedSeniorHero hero={data.hero} cityLabel={cityLabel} />
      <TrustedSeniorChoose choose={data.choose} cityLabel={cityLabel} />
      <TrustedSeniorPillars pillars={data.pillars} cityLabel={cityLabel} />
      <TrustedSeniorPackages packages={data.packages} cityLabel={cityLabel} />
      <TrustedSeniorPromise promise={data.promise} cityLabel={cityLabel} />
      <TrustedSeniorInsights insights={data.insights} cityLabel={cityLabel} posts={posts} />
      <TrustedSeniorServices servicesData={data.services} cityLabel={cityLabel} services={services} />
      <TrustedSeniorTestimonials testimonialsData={data.testimonials} cityLabel={cityLabel} testimonials={testimonials} />
      <TrustedSeniorContact
        contact={data.contact}
        cityLabel={cityLabel}
        location={location}
        brand={brand}
        cityName={cityName}
        stateName={stateName}
      />
      <TrustedSeniorFaq faq={data.faq} cityLabel={cityLabel} faqs={faqs} />
    </main>
  );
}
