import Link from "next/link";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import { Container, Stack, Text, Button } from "@/components/primitives";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export function SiteHeader({
  brand,
  location,
}: {
  brand: Brand;
  location: Location | null;
}) {
  const items = brand.headerMenu?.items || [];
  // Phone/address come from the Location (city subdomain) only. The brand
  // itself has no contact data — it's the marketing surface, not a franchise.
  const phone = location?.phone;
  const cityLabel = location?.addressLocality || location?.city.split(",")[0];
  if (brand.domain === RESPITE_CARE_DOMAIN) {
    const links = [
      { label: "About", href: "/about" },
      { label: "Care guides", href: "/handbooks" },
      { label: "Caregiver stories", href: "/caregivers" },
      ...items.filter((item) => !["/about", "/handbooks", "/caregivers", "/contact"].includes(item.url))
        .map((item) => ({ label: item.label, href: item.url, target: item.target })),
    ];
    return (
      <header className="sticky top-0 z-50 border-b border-[#dfd4ef] bg-[#fcfaff] text-[#251739]">
        <Container size="lg" padX="lg">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-8">
            <Link href="/" aria-label={`${brand.displayName} home`} className="flex min-w-0 items-center gap-3 py-3">
              {brand.logo ? (
                <img src={logoSrc(brand.logo)} alt={brand.displayName} width={320} height={80} className="h-10 w-auto max-w-[145px] object-contain sm:h-12 sm:max-w-[190px]" />
              ) : (
                <span className="font-display text-lg font-bold">{brand.displayName}</span>
              )}
              {cityLabel && <span className="truncate text-xs font-semibold text-[#176447]">{cityLabel}</span>}
            </Link>
            <nav aria-label="Main navigation" className="order-3 col-span-2 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#dfd4ef] py-2.5 md:order-none md:col-span-1 md:justify-center md:border-0 md:py-0">
              {links.map((link) => (
                <Link key={link.href} href={link.href} target={"target" in link ? link.target : undefined} className="text-sm font-semibold text-[#443153] hover:text-[#6129b8] hover:underline underline-offset-4">
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link href="/contact" className="justify-self-end rounded-full bg-[#176447] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#104b35]">
              Get in Touch
            </Link>
          </div>
        </Container>
      </header>
    );
  }
  const contactHref = location
    ? "/#contact-form"
    : "/#locations";

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <Container size="lg" padX="lg">
        <Stack direction="row" align="center" justify="between" gap="lg" className="py-md">
          <Link href="/" className="flex flex-col leading-tight min-w-0 flex-1 sm:flex-initial" aria-label={`${brand.displayName} home`}>
            {brand.logo ? (
              <div className="flex items-center gap-xs">
                <img
                  src={logoSrc(brand.logo)}
                  alt={brand.displayName}
                  // CMS logos are 320×80; the attributes only reserve the aspect
                  // ratio (CSS sets the rendered size), so a differently shaped
                  // logo still renders at its natural ratio once loaded.
                  width={320}
                  height={80}
                  decoding="async"
                  className="h-11 sm:h-14 w-auto object-contain max-w-[180px] sm:max-w-[240px]"
                />
                {cityLabel && (
                  <span className="font-display font-bold text-base sm:text-h4 text-text-muted font-normal self-center whitespace-nowrap">
                    · {cityLabel}
                  </span>
                )}
              </div>
            ) : (
              <span className="font-display font-bold text-base sm:text-h4 break-words leading-none">
                {brand.displayName}
                {cityLabel && (
                  <span className="text-text-muted font-normal block sm:inline"> · {cityLabel}</span>
                )}
              </span>
            )}
            {brand.tagline && (
              <Text as="span" size="xs" color="muted" className="hidden sm:block truncate mt-1">
                {brand.tagline}
              </Text>
            )}
          </Link>

          <nav className="flex-shrink-0">
            <Stack direction="row" gap="md" align="center" justify="end" className="sm:gap-lg">
              <div className="hidden sm:flex items-center gap-lg">
                {items.length > 0 ? (
                  items.map((item) => (
                    <Link
                      key={`${item.label}-${item.url}`}
                      href={item.url}
                      target={item.target}
                      className="text-body-sm text-text-muted hover:text-primary transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))
                ) : (
                  <>
                    <Link href="/about" className="text-body-sm text-text-muted hover:text-primary transition-colors">
                      About
                    </Link>
                  </>
                )}
              </div>
              <Button
                variant="solid"
                size="sm"
                radius="full"
                href={contactHref}
                className="text-[10px] sm:text-body-sm shadow-sm shadow-primary/20"
              >
                Get in Touch
              </Button>
            </Stack>
          </nav>
        </Stack>
      </Container>
    </header>
  );
}

/**
 * Serve WordPress-hosted logos through the Next image optimizer (WebP, ~3x
 * smaller than the source PNG). 420w covers the 240px max box at ~1.75x DPR.
 * Hosts not allowed by next.config images.remotePatterns are passed through.
 */
function logoSrc(url: string): string {
  try {
    const { hostname, pathname } = new URL(url);
    const optimizable =
      (hostname === "www.blog.aimarketingtechnology.com" ||
        hostname === "blog.aimarketingtechnology.com") &&
      pathname.startsWith("/wp-content/uploads/") &&
      !pathname.endsWith(".svg");
    return optimizable ? `/_next/image?url=${encodeURIComponent(url)}&w=420&q=75` : url;
  } catch {
    return url;
  }
}
