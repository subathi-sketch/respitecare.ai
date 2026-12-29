import Link from "next/link";
import {
  Surface,
  Container,
  Stack,
  Heading,
  Text,
} from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";
import { getPublicLocationsForBrand } from "@/lib/wp/location-loader";
import { FormEmbed } from "./form-embed";
import { ContactFormUnavailable } from "./city-contact-form";

async function RespiteCareOfficeList({ brand }: Pick<BrandTemplateProps, "brand">) {
  const locations = await getPublicLocationsForBrand(brand);
  const offices = locations.filter((office) => office.phone || office.email || office.formData?.trim());

  return (
    <Surface pad="lg" border radius="lg">
      <Stack direction="column" gap="md">
        <Heading level={2} size="md">Contact a local office</Heading>
        <Text size="md" color="muted">
          {offices.length
            ? "Choose your nearest office to ask about respite care and availability."
            : "Online enquiry options are currently unavailable. Please check back shortly."}
        </Text>
        {offices.length > 0 && (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {offices.map((office) => {
              const city = office.addressLocality || office.city.split(",")[0];
              const region = office.addressRegion || office.state;
              return (
                <li key={office.databaseId} className="flex flex-col gap-2 rounded-xl border border-border bg-surface-muted p-4">
                  <Link
                    href={`https://${office.slug}.${brand.domain}/contact`}
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    {[city, region].filter(Boolean).join(", ")} <span aria-hidden="true">↗</span>
                  </Link>
                  {office.phone && (
                    <a href={`tel:${office.phone.replace(/[^+0-9]/g, "")}`} className="hover:underline">
                      {office.phone}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Stack>
    </Surface>
  );
}

export function ContactTemplate({ brand, location }: BrandTemplateProps) {
  const isRespiteCare = brand.domain === RESPITE_CARE_DOMAIN;
  const brandContact = isRespiteCare && !location ? brand : null;
  const phone = location?.phone || brandContact?.contactPhone;
  const email = location?.email || brandContact?.contactEmail?.trim();
  const address = location
    ? [
        location.streetAddress,
        location.addressLocality || location.city,
        location.addressRegion || location.state,
        location.postalCode
      ]
      .filter(Boolean)
      .join(", ") || null
    : null;

  const optInMethod = brand.sms.optInMethod ?? "web_form";
  const showOfflineNotice = optInMethod === "offline" || optInMethod === "both";
  const embed = location?.formData?.trim() || brand.contactFormEmbed?.trim();
  const hasContactDetails = phone || email || address || (showOfflineNotice && brand.sms.offlineFlow);

  if (isRespiteCare && !location) {
    return (
      <main>
        <header className="bg-[#251739] text-[#fcfaff]">
          <Container size="lg" padX="lg">
            <div className="grid items-center gap-8 py-12 md:grid-cols-[1.35fr_1fr] md:py-20">
              <div className="space-y-5">
                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Let’s talk about respite care.</h1>
                <p className="max-w-[38rem] text-lg leading-relaxed text-[#e6daef]">
                  Ask about care options or find a local office that can help you check availability.
                </p>
              </div>
              <div className="rounded-2xl bg-[#fcfaff] p-6 text-[#251739] sm:p-8">
                <h2 className="font-display text-xl font-bold">Contact options</h2>
                <div className="mt-4 flex flex-col items-start gap-3 break-words">
                  {embed && <a className="font-semibold text-primary underline underline-offset-4" href="#enquiry">Send an enquiry</a>}
                  {email && <a className="max-w-full font-semibold text-primary underline underline-offset-4" href={`mailto:${email}`}>{email}</a>}
                  {phone && <a className="font-semibold text-primary underline underline-offset-4" href={`tel:${phone.replace(/[^+0-9]/g, "")}`}>{phone}</a>}
                  <a className="font-semibold text-primary underline underline-offset-4" href="#local-offices">Find a local office</a>
                </div>
              </div>
            </div>
          </Container>
        </header>
        <Container size="lg" padX="lg">
          <div className="space-y-8 py-10 md:py-14">
            {embed && (
              <section id="enquiry" className="scroll-mt-28">
                <Surface pad="lg" border radius="lg">
                  <Stack direction="column" gap="md">
                    <Heading level={2} size="md">Send an enquiry</Heading>
                    <FormEmbed html={embed} />
                  </Stack>
                </Surface>
              </section>
            )}
            <div id="local-offices" className="scroll-mt-28" data-contact-form-missing={embed ? undefined : true}>
              <RespiteCareOfficeList brand={brand} />
            </div>
            {showOfflineNotice && brand.sms.offlineFlow && (
              <section className="border-t border-border pt-6">
                <Heading level={2} size="sm">SMS Consent</Heading>
                <Text size="sm" color="muted" className="mt-2 whitespace-pre-line">{brand.sms.offlineFlow}</Text>
              </section>
            )}
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <Surface pad="2xl">
        <Container size="lg" padX="lg">
          <Stack direction="column" gap="2xl">
            <Stack direction="column" gap="md" className="max-w-[42rem]">
              <Heading level={1} size="display" weight="bold">
                Contact {brand.displayName}
              </Heading>
              <Text size="lg" color="muted">
                {!embed
                  ? "Get in touch to ask about respite care and availability."
                  : "Tell us what kind of care you're looking for and we'll be in touch."}
              </Text>
            </Stack>

            <Stack direction="row" gap="2xl" align="start" wrap>
              {hasContactDetails && (
                <div className="w-full md:w-[22rem] md:flex-shrink-0 p-8 bg-surface-muted border border-border shadow-sm">
                  <Stack direction="column" gap="xl">
                    {(phone || email || address) && (
                      <Stack direction="column" gap="md">
                        <Heading level={2} size="sm" weight="bold">
                          Get in touch
                        </Heading>
                        <Stack direction="column" gap="sm">
                          {phone && (
                            <Text size="md" weight="medium">
                              <a href={`tel:${phone.replace(/[^+0-9]/g, "")}`} className="hover:text-primary transition-colors flex items-center gap-3">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                {phone}
                              </a>
                            </Text>
                          )}
                          {email && (
                            <Text size="md" weight="medium">
                              <a href={`mailto:${email}`} className="hover:text-primary transition-colors flex items-center gap-3">
                                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                {email}
                              </a>
                            </Text>
                          )}
                          {address && (
                            <Text size="md" color="muted" className="flex items-start gap-3 mt-2">
                              <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                              <span>{address}</span>
                            </Text>
                          )}
                        </Stack>
                      </Stack>
                    )}

                    {showOfflineNotice && brand.sms.offlineFlow && (
                      <Stack direction="column" gap="md" className="pt-6 border-t border-border">
                        <Heading level={2} size="sm" weight="bold">
                          SMS Consent
                        </Heading>
                        <Text size="sm" color="muted" className="whitespace-pre-line leading-relaxed">
                          {brand.sms.offlineFlow}
                        </Text>
                      </Stack>
                    )}
                  </Stack>
                </div>
              )}

              <div className="flex-1 min-w-0 w-full" data-contact-form-missing={isRespiteCare && !embed ? true : undefined}>
                {embed ? (
                  // Render the brand's third-party form embed. FormEmbed
                  // re-executes <script> tags so HubSpot / GoHighLevel /
                  // JotForm loaders actually run.
                  <FormEmbed html={embed} />
                ) : isRespiteCare ? (
                  <RespiteCareOfficeList brand={brand} />
                ) : (
                  <ContactFormUnavailable />
                )}
              </div>
            </Stack>
          </Stack>
        </Container>
      </Surface>
    </main>
  );
}
