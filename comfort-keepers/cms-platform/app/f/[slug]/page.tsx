import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { resolveTenant } from "@/lib/tenant/resolve-tenant";
import { getFormBySlug } from "@/lib/wp/form-loader";
import { FormEmbed } from "@/components/contact/form-embed";
import { buildMetadata } from "@/lib/seo/metadata";

/**
 * Standalone hosted form page.
 *
 * Org-wide forms live at /f/<slug> on any brand domain — in practice
 * forms.wigoh.ai. The Form record carries no brand association; the hosting
 * brand supplies the default tokens, which each form may override.
 *
 * This route sits outside the (site) route group, so it gets no site header,
 * footer or chatbot. It renders its own logo instead, which is what lets one
 * host serve forms that each look like whoever they are for.
 *
 * There is no authorization table. A form renders if its post is published
 * and 404s otherwise, so publishing state in WP is the whole gate.
 */

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const tenant = await resolveTenant();
  if (!tenant) return { title: "Not found", robots: "noindex,nofollow" };

  const form = await getFormBySlug(slug);
  if (!form) return { title: "Not found", robots: "noindex,nofollow" };

  const title = form.heading || form.title;
  return buildMetadata({
    brand: tenant.brand,
    location: tenant.location,
    path: `/f/${slug}`,
    title,
    description: form.intro || title,
    noindex: form.noindex,
  });
}

export default async function FormPage({ params }: Params) {
  const { slug } = await params;

  const tenant = await resolveTenant();
  if (!tenant) notFound();

  const form = await getFormBySlug(slug);
  if (!form) notFound();

  // Per-form token overrides, scoped to this subtree. Anything the form leaves
  // empty keeps the hosting brand's value, since the variable stays unset and
  // resolves against the one set on <html>.
  const overrides: Record<string, string> = {};
  if (form.colorPrimary) overrides["--brand-color-primary"] = form.colorPrimary;
  if (form.colorPrimaryFg) overrides["--brand-color-primary-fg"] = form.colorPrimaryFg;
  if (form.colorBackground) overrides["--brand-color-background"] = form.colorBackground;

  const logo = form.logo ?? tenant.brand.logo;
  const logoAlt = form.logo
    ? form.logoAlt || form.heading || form.title
    : tenant.brand.displayName;

  const backgroundStyle = form.colorBackground
    ? { backgroundColor: form.colorBackground }
    : { background: "radial-gradient(circle at 50% 35%, #2b82b9 0%, #16567f 100%)" };

  return (
    <div
      className="flex-1 flex flex-col w-full"
      style={{
        ...backgroundStyle,
        ...overrides,
      } as CSSProperties}
    >
      <header className="flex flex-col items-center pt-12 pb-6 px-lg text-center">
        <svg
          className="logo-mark h-16 sm:h-20 w-auto mb-4"
          viewBox="0 0 120 90"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Comfort Keepers logo"
        >
          <ellipse cx="60" cy="40" rx="52" ry="38" fill="#4aa8d8" />
          {/* white heart with path sweep */}
          <path
            d="M60 72
               C 48 60, 26 48, 26 32
               C 26 20, 36 13, 46 13
               C 53 13, 58 17, 60 21
               C 62 17, 67 13, 74 13
               C 84 13, 94 20, 94 32
               C 94 40, 88 48, 80 55
               L 112 88
               L 66 78
               Z"
            fill="#ffffff"
          />
          {/* small red heart */}
          <path
            d="M60 44
               C 56 39, 49 35, 49 29
               C 49 24, 53 21, 56 21
               C 58 21, 59.5 22.5, 60 24
               C 60.5 22.5, 62 21, 64 21
               C 67 21, 71 24, 71 29
               C 71 35, 64 39, 60 44 Z"
            fill="#d9272e"
          />
        </svg>
        <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
          Comfort Keepers®
        </span>
        <span className="text-xs sm:text-sm text-blue-100/80 tracking-wider font-sans font-medium mt-1">
          Elevating the Human Spirit℠
        </span>
      </header>

      <main className="mx-auto w-full px-lg pb-12 flex-1 flex flex-col justify-center" style={{ maxWidth: 720 }}>
        <div className="text-center mb-8 max-w-[640px] mx-auto">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4 tracking-tight leading-tight">
            {form.heading || form.title}
          </h1>

          {form.intro ? (
            <p className="text-body-md sm:text-body-lg text-blue-100/90 leading-relaxed font-sans">
              {form.intro}
            </p>
          ) : null}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-10 border border-white/10 w-full">
          {form.embed ? (
            <FormEmbed html={form.embed} />
          ) : (
            // Matches the /contact convention: surface the gap rather than
            // substituting a form that would silently discard submissions.
            <div data-form-embed-missing className="text-text-muted text-center py-8">
              {`<TODO: missing form_embed for /f/${slug}>`}
            </div>
          )}
        </div>
      </main>

      <footer className="mt-auto py-8 text-center text-xs text-blue-100/70 space-y-1 px-4">
        <p className="flex items-center justify-center gap-1">
          Thank you for trusting {tenant.brand.displayName} with your care{" "}
          <span className="text-red-500 text-sm">❤️</span>
        </p>
        <p>© {tenant.brand.displayName}. All rights reserved.</p>
      </footer>
    </div>
  );
}
