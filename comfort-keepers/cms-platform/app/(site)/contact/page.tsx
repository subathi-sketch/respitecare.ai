import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { templatesForBrand } from "@/lib/brands/registry";
import { ContactTemplate } from "@/components/contact/contact-page";
import { buildMetadata, brandTitleName } from "@/lib/seo/metadata";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };
  const brandName = brandTitleName(tenant.brand);
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: "/contact",
    title: "Contact",
    description: tenant.brand.domain === RESPITE_CARE_DOMAIN
      ? "Find public respite care and caregiver support resources through the U.S. Eldercare Locator."
      : `Reach ${brandName} to ask about in-home care, check availability near you, or talk through your family's situation with a local care advisor.`,
  });
}

export default async function ContactPage() {
  const tenant = await resolveTenant();
  if (!tenant) notFound();
  const templates = templatesForBrand(tenant.brand);
  const Template = templates?.Contact ?? ContactTemplate;
  return <Template brand={tenant.brand} location={tenant.location} />;
}
