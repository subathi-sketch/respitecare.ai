import type { ReactNode } from "react";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBrandJsonLd } from "@/lib/seo/jsonld";
import { ChatbotWidget } from "@/components/contact/chatbot-widget";

/**
 * Chrome for the marketing site: header, footer, chatbot, brand JSON-LD.
 *
 * This lives in a route group rather than the root layout so that standalone
 * pages — currently the hosted forms at /f/<slug> — can opt out of site
 * navigation and carry their own branding instead. Route groups do not affect
 * URLs: /about is still /about.
 *
 * Anything that must apply to every route regardless (html/body, fonts, brand
 * CSS variables, BrandProvider) stays in app/layout.tsx.
 */
export default async function SiteLayout({ children }: { children: ReactNode }) {
  const tenant = await resolveTenant();
  const brand = tenant?.brand;

  if (!brand) return <>{children}</>;

  return (
    <>
      <JsonLd data={buildBrandJsonLd(brand, tenant?.location ?? null)} />
      <SiteHeader brand={brand} location={tenant?.location ?? null} />
      <div className="flex-1">{children}</div>
      <SiteFooter brand={brand} location={tenant?.location ?? null} />
      {tenant?.location?.chatbotId && (
        <ChatbotWidget chatbotId={tenant.location.chatbotId} />
      )}
    </>
  );
}
