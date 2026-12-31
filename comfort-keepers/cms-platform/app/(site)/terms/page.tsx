import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { templatesForBrand } from "@/lib/brands/registry";
import { TermsTemplate } from "@/components/legal/legal-page";
import { buildMetadata, brandTitleName } from "@/lib/seo/metadata";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };
  const brandName = brandTitleName(tenant.brand);
  const unpublished = tenant.brand.domain === RESPITE_CARE_DOMAIN &&
    !tenant.location?.termsBody?.trim() && !tenant.brand.legal.termsBody?.trim();
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: "/terms",
    title: "Terms of Service",
    description: tenant.brand.domain === RESPITE_CARE_DOMAIN
      ? "Terms of Service for this respite care information site."
      : `Terms governing your use of ${brandName}, including the messaging program terms for SMS communications.`,
    noindex: unpublished,
  });
}

export default async function TermsPage() {
  const tenant = await resolveTenant();
  if (!tenant) notFound();
  const templates = templatesForBrand(tenant.brand);
  const Template = templates?.Terms ?? TermsTemplate;
  return <Template brand={tenant.brand} location={tenant.location} />;
}
