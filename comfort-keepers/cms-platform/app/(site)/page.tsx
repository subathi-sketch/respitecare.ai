import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { templatesForBrand } from "@/lib/brands/registry";
import {
  buildMetadata,
  homeDescription,
  homeTitle,
} from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };
  const cityLabel = tenant.location?.addressLocality || tenant.location?.city.split(",")[0];
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: "/",
    // Absolute so the layout's "%s | Brand" template cannot turn the home
    // page into "Brand | Brand".
    title: homeTitle(tenant.brand, cityLabel, tenant.location?.addressRegion || tenant.location?.state),
    titleAbsolute: true,
    description: homeDescription(tenant.brand, cityLabel),
  });
}

export default async function Home() {
  const tenant = await resolveTenant();
  if (!tenant) notFound();
  const templates = templatesForBrand(tenant.brand);
  if (!templates) notFound();
  if (tenant.subdomain) {
    const LocationTemplate = (templates.Locations && templates.Locations[tenant.subdomain]) || templates.Location;
    if (LocationTemplate) {
      return <LocationTemplate brand={tenant.brand} location={tenant.location} />;
    }
  }

  const HomeTemplate = templates.Home;
  return <HomeTemplate brand={tenant.brand} location={tenant.location} />;
}
