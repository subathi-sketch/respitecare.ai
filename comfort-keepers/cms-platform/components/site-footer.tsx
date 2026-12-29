import Link from "next/link";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import { blogNavLinks } from "@/lib/brands/nav";
import { Container, Stack, Heading, Text } from "@/components/primitives";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";

export function SiteFooter({
  brand,
  location,
}: {
  brand: Brand;
  location: Location | null;
}) {
  const items = brand.footerMenu?.items || [];
  const blogLinks = blogNavLinks(brand);
  // The footer always exposes every section plus the legal pages. Previously
  // this nav only rendered on city subdomains, which left /privacy and /terms
  // orphaned (no internal links) on the brand apex sites.
  const coveredHrefs = new Set([
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    ...blogLinks.map((link) => link.href),
  ]);
  const extraMenuItems = items.filter((item) => !coveredHrefs.has(item.url));
  const year = new Date().getFullYear();
  // Address/phone/email only render on city subdomains, where a Location is
  // resolved. The brand surface itself never renders contact info.
  const phone = location?.phone;
  const email = location?.email;
  const address = location
    ? [location.streetAddress, location.addressLocality, location.addressRegion, location.postalCode]
      .filter(Boolean)
      .join(", ")
    : [brand.address.street, brand.address.city, brand.address.region, brand.address.postal]
      .filter(Boolean)
      .join(", ") || null;

  const showDba =
    brand.legalBusinessName &&
    brand.legalBusinessName.toLowerCase() !== brand.displayName.toLowerCase();
  const copyrightOwner = brand.legalBusinessName || brand.displayName;

  if (brand.domain === RESPITE_CARE_DOMAIN) {
    const sections = [
      { label: "Resources", links: [...blogLinks, { label: "About", href: "/about" }] },
      { label: "Site information", links: [
        { label: "Contact", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        ...extraMenuItems.map((item) => ({ label: item.label, href: item.url, target: item.target })),
      ] },
    ];
    return (
      <footer className="bg-[#251739] text-[#fcfaff]">
        <Container size="lg" padX="lg">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#5c4572] py-8">
            <h2 className="font-display text-2xl font-bold">Questions about respite care?</h2>
            <Link href="/contact" className="rounded-full bg-[#e4f5eb] px-5 py-2.5 text-sm font-bold text-[#154d38] hover:bg-white">Find contact options</Link>
          </div>
          <div className="flex flex-col gap-8 py-9 lg:flex-row lg:justify-between lg:gap-12">
            <div className="w-full min-w-0 space-y-2 lg:max-w-[28rem]">
              <Link href="/" className="font-display text-xl font-bold">{brand.displayName}{location && ` · ${location.addressLocality || location.city.split(",")[0]}`}</Link>
              {brand.tagline && <p className="text-sm leading-relaxed text-[#e6daef]" style={{ maxWidth: "42ch" }}>{brand.tagline}</p>}
              {address && <p className="text-sm text-[#e6daef]">{address}</p>}
              {phone && <a className="block text-sm underline underline-offset-4" href={`tel:${phone.replace(/[^+0-9]/g, "")}`}>{phone}</a>}
              {email && <a className="block break-words text-sm underline underline-offset-4" href={`mailto:${email}`}>{email}</a>}
            </div>
            <div className="grid w-full min-w-0 grid-cols-1 gap-6 min-[360px]:grid-cols-2 lg:max-w-[32rem]">
              {sections.map((section) => (
                <nav key={section.label} aria-label={section.label}>
                  <h3 className="font-semibold">{section.label}</h3>
                  <ul className="mt-3 space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}><Link href={link.href} target={"target" in link ? link.target : undefined} className="text-sm text-[#e6daef] hover:text-white hover:underline underline-offset-4">{link.label}</Link></li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 border-t border-[#5c4572] py-4 text-center text-xs text-[#e6daef]">
            <span>© {year} {copyrightOwner}</span>
            {showDba && <span>Operated by {brand.legalBusinessName}.</span>}
          </div>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-border bg-surface">
      <Container size="lg" padX="lg">
        <Stack direction="column" gap="lg" className="py-xl">
          <Stack direction="row" align="start" justify="between" gap="xl" wrap>
            <Stack direction="column" gap="sm" className="max-w-[28rem]">
              <Heading level={2} size="md" weight="bold">
                {brand.displayName}
                {location && (
                  <span className="text-slate-600 font-normal"> · {location.addressLocality || location.city.split(",")[0]}</span>
                )}
              </Heading>
              {brand.tagline && (
                <Text size="sm" color="muted">
                  {brand.tagline}
                </Text>
              )}
              {showDba && (
                <Text size="xs" color="muted">
                  Operated by {brand.legalBusinessName}.
                </Text>
              )}
              <Stack direction="column" gap="xs">
                {address && (
                  <Text size="sm" color="muted">
                    {address}
                  </Text>
                )}
                {email && <Text size="sm" color="muted">{email}</Text>}
                {phone && <Text size="sm" color="muted">{phone}</Text>}
              </Stack>
            </Stack>

            <Stack direction="row" gap="2xl" wrap>
              <nav aria-label="Explore">
                <Stack direction="column" gap="sm">
                  <Text size="xs" color="muted" weight="medium" className="uppercase tracking-widest">
                    Explore
                  </Text>
                  {blogLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-body-sm text-text-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/about"
                    className="text-body-sm text-text-muted hover:text-primary transition-colors"
                  >
                    About
                  </Link>
                  <Link
                    href="/contact"
                    className="text-body-sm text-text-muted hover:text-primary transition-colors"
                  >
                    Contact
                  </Link>
                </Stack>
              </nav>

              <nav aria-label="Legal">
                <Stack direction="column" gap="sm">
                  <Text size="xs" color="muted" weight="medium" className="uppercase tracking-widest">
                    Legal Pages
                  </Text>
                  {extraMenuItems.map((item) => (
                    <Link
                      key={`${item.label}-${item.url}`}
                      href={item.url}
                      target={item.target}
                      className="text-body-sm text-text-muted hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/privacy"
                    className="text-body-sm text-text-muted hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className="text-body-sm text-text-muted hover:text-primary transition-colors"
                  >
                    Terms of Service
                  </Link>
                </Stack>
              </nav>
            </Stack>
          </Stack>

          <Text size="xs" color="muted">
            © {year} {copyrightOwner}. All rights reserved.
          </Text>
        </Stack>
      </Container>
    </footer>
  );
}
