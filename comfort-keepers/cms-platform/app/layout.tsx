import type { Metadata, Viewport } from "next";
import type { ReactNode, CSSProperties } from "react";
import "./globals.css";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { brandToCssVars } from "@/lib/design/tokens";
import { brandFontStacks } from "@/lib/design/self-hosted-fonts";
import { BrandProvider, type ClientBrand } from "@/lib/design/brand-context";
import type { Brand } from "@/lib/tenant/resolve-brand";
import { brandTitleName } from "@/lib/seo/metadata";
import { BrandFonts } from "@/components/seo/brand-fonts";

/**
 * Drops the heavy WYSIWYG legal bodies before the brand crosses the
 * server/client boundary. Lives in the server module so it runs before React
 * serializes the prop into the RSC payload.
 */
function toClientBrand(b: Brand): ClientBrand {
  return {
    ...b,
    legal: {
      privacyUpdatedAt: b.legal.privacyUpdatedAt,
      termsUpdatedAt: b.legal.termsUpdatedAt,
    },
  };
}

/**
 * Brand favicons come from WordPress and are often full-size PNGs (100–170 KB)
 * fetched on every cold page load just to paint a 32px tab icon. Route raster
 * icons through the Next image optimizer so the browser gets a ~96px WebP.
 *
 * SVG/ICO are left alone: the optimizer rejects SVG unless
 * dangerouslyAllowSVG is on, and ICO cannot be resized.
 */
function optimizedFavicon(url: string): string {
  if (!/\.(png|jpe?g|webp)(\?|$)/i.test(url)) return url;
  return `/_next/image?url=${encodeURIComponent(url)}&w=96&q=75`;
}

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await resolveTenant();
  const brand = tenant?.brand;

  if (!brand) {
    return {
      title: { default: "Loading...", template: "%s" },
    };
  }

  if (brand.domain === "respitecare.ai") return { title: "Respite care resources", icons: { icon: "/assets/respite-resources.svg" } };

  const brandName = brandTitleName(brand);

  return {
    title: { default: brandName, template: `%s | ${brandName}` },
    description: brand.tagline || undefined,
    icons: brand.favicon
      ? [{ rel: "icon", url: optimizedFavicon(brand.favicon) }]
      : undefined,
    openGraph: brand.ogImage ? { images: [brand.ogImage] } : undefined,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1917" },
  ],
};

/** Origin of an absolute URL, or null. Used for preconnect hints. */
function originOf(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const { origin } = new URL(url);
    return origin.startsWith("http") ? origin : null;
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const tenant = await resolveTenant();
  const brand = tenant?.brand;
  // Self-hosted families are resolved here (server-only module, see
  // lib/design/self-hosted-fonts.ts) and override the CMS family names.
  const cssVars = brand
    ? (brandToCssVars(brand, brandFontStacks(brand.fonts)) as CSSProperties)
    : undefined;
  // The header logo is streamed straight from WordPress, not through the image
  // optimizer, and it is above the fold on every page.
  const logoOrigin = originOf(brand?.logo);

  return (
    <html lang="en" style={cssVars}>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        {logoOrigin && <link rel="preconnect" href={logoOrigin} />}
        {brand ? (
          <BrandProvider brand={toClientBrand(brand)}>
            <BrandFonts brand={brand} />
            {children}
          </BrandProvider>
        ) : (
          children
        )}
      </body>
    </html>
  );
}
