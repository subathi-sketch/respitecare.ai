import {
  Surface,
  Container,
  Stack,
  Heading,
  Text,
} from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { RESPITE_CARE_DOMAIN } from "@/lib/brands/respitecare";
import { FormEmbed } from "./form-embed";
import { ContactFormUnavailable } from "./city-contact-form";

export function ContactTemplate({ brand, location }: BrandTemplateProps) {
  const isRespiteCare = brand.domain === RESPITE_CARE_DOMAIN;
  const phone = location?.phone;
  const email = location?.email;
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

  if (isRespiteCare) {
    const fieldClass = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 py-2 text-text";

    return (
      <main className="bg-surface-muted">
        <Container size="lg" padX="lg">
          <div className="grid items-start gap-8 py-12 md:grid-cols-2 md:py-20">
            <div className="space-y-4">
              <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">Contact and support</h1>
              <p className="max-w-[34rem] text-lg leading-relaxed text-text-muted">
                For help finding local services for older adults and family caregivers, contact the federal Eldercare Locator.
              </p>
              <section className="mt-6 space-y-4 rounded-2xl border border-border bg-white p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-text">Eldercare Locator</h2>
                <p className="text-text-muted">A public service of the U.S. Administration for Community Living.</p>
                <a href="tel:+18006771116" className="inline-flex min-h-12 items-center rounded-full bg-[#176447] px-5 py-3 font-bold text-white hover:bg-[#104b35]">Call 1-800-677-1116</a>
              </section>
            </div>
            <section aria-labelledby="respite-contact-form-title" className="min-w-0 space-y-4 rounded-2xl border border-border bg-white p-6 sm:p-8">
              <h2 id="respite-contact-form-title" className="font-display text-2xl font-bold text-text">Send a message</h2>
              {embed ? (
                <FormEmbed html={embed} />
              ) : (
                <form aria-labelledby="respite-contact-form-title" aria-describedby="respite-contact-form-status">
                  <p id="respite-contact-form-status" className="mb-4 text-sm text-text-muted">Sending is currently unavailable. For help finding local caregiver services, call the Eldercare Locator.</p>
                  <fieldset className="space-y-4">
                    <label className="block text-sm font-semibold text-text">
                      Name
                      <input name="name" autoComplete="name" required className={fieldClass} />
                    </label>
                    <label className="block text-sm font-semibold text-text">
                      Email address
                      <input name="email" type="email" autoComplete="email" required className={fieldClass} />
                    </label>
                    <label className="block text-sm font-semibold text-text">
                      Message
                      <textarea name="message" rows={4} required className={fieldClass} />
                    </label>
                    <button type="submit" disabled className="min-h-11 rounded-lg bg-[#176447] px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60">
                      Send enquiry
                    </button>
                  </fieldset>
                </form>
              )}
            </section>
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

              <div className="flex-1 min-w-0 w-full">
                {embed ? (
                  // Render the brand's third-party form embed. FormEmbed
                  // re-executes <script> tags so HubSpot / GoHighLevel /
                  // JotForm loaders actually run.
                  <FormEmbed html={embed} />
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
