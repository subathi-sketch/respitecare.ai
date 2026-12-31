import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { templatesForBrand } from "@/lib/brands/registry";
import { PrivacyTemplate } from "@/components/legal/legal-page";
import { buildMetadata, brandTitleName } from "@/lib/seo/metadata";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };
  const brandName = brandTitleName(tenant.brand);
  const unpublished = tenant.brand.domain === RESPITE_CARE_DOMAIN &&
    !tenant.location?.privacyPolicyBodyHtml?.trim() && !tenant.brand.legal.privacyBody?.trim();
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: "/privacy",
    title: "Privacy Policy",
    description: tenant.brand.domain === RESPITE_CARE_DOMAIN
      ? "Privacy Policy for this respite care information site."
      : `How ${brandName} collects, uses, and protects your information, including SMS and text-message data.`,
    noindex: unpublished,
  });
}

export default async function PrivacyPage() {
  const tenant = await resolveTenant();
  if (!tenant) notFound();
  const templates = templatesForBrand(tenant.brand);
  const Template = templates?.Privacy ?? PrivacyTemplate;
  return <Template brand={tenant.brand} location={tenant.location} />;
}
