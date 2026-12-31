import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { templatesForBrand } from "@/lib/brands/registry";
import { buildMetadata, brandTitleName } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };
  const brandName = brandTitleName(tenant.brand);
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: "/about",
    // The layout template appends "| Brand", so the page title must not.
    title: tenant.brand.domain === "respitecare.ai" ? "About these guides" : "About",
    description: tenant.brand.domain === "respitecare.ai" ? "Learn how to use the respite care guides, compare settings and prepare for a conversation with a local program." : `Learn about ${brandName} — who we serve and how our in-home care approach helps older adults stay safe, comfortable, and independent at home.`,
  });
}

export default async function About() {
  const tenant = await resolveTenant();
  if (!tenant) notFound();
  const templates = templatesForBrand(tenant.brand);
  if (!templates?.About) notFound();
  const AboutTemplate = templates.About;
  return <AboutTemplate brand={tenant.brand} location={tenant.location} />;
}
