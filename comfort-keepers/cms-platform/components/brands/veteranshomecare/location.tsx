import { notFound } from "next/navigation";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getServicesForBrand, getFaqsForBrand } from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { VETERANS_CARE_LOCATIONS } from "./location-data";

import { VeteransCareHero } from "@/components/all-components-sections/static/veteranscare-hero";
import { VeteransCareChoose } from "@/components/all-components-sections/static/veteranscare-choose";
import { VeteransCareCompanion } from "@/components/all-components-sections/static/veteranscare-companion";
import { VeteransCareHonor } from "@/components/all-components-sections/static/veteranscare-honor";
import { VeteransCareServices } from "@/components/all-components-sections/services/veteranscare-services";
import { VeteransCareInsights } from "@/components/all-components-sections/local-insights/veteranscare-insights";
import { VeteransCareContact } from "@/components/all-components-sections/contact/veteranscare-contact";
import { VeteransCareFaq } from "@/components/all-components-sections/faq/veteranscare-faq";

export async function VeteransHomeCareLocation({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;
  if (!subdomain || !VETERANS_CARE_LOCATIONS[subdomain]) {
    notFound();
  }

  const data = VETERANS_CARE_LOCATIONS[subdomain];

  const [services, faqs, posts] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId, subdomain),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
  ]);

  return (
    <main className="bg-stone-50/30">
      <VeteransCareHero data={data} brand={brand} location={location} />
      <VeteransCareChoose data={data} />
      <VeteransCareServices services={services} data={data} />
      <VeteransCareCompanion data={data} />
      <VeteransCareHonor data={data} />
      <VeteransCareInsights posts={posts} data={data} />
      <VeteransCareContact location={location} brand={brand} data={data} />
      <VeteransCareFaq faqs={faqs} data={data} />
    </main>
  );
}
