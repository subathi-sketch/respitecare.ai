import Link from "next/link";
import { Surface, Container, Stack, Heading, Text, Icon } from "@/components/primitives";
import { CityContactForm } from "@/components/contact/city-contact-form";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { LocationData } from "../types";

export function ComfortCareContact({ 
  location, 
  brand,
  data
}: { 
  location?: any; 
  brand: Brand;
  data: LocationData;
}) {
  return (
    <Surface id="contact-form" pad="2xl" variant="default" className="border-t border-stone-100 bg-white py-20 md:py-28">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left Column: Contact details (5 cols) */}
          <Stack direction="column" gap="xl" className="lg:col-span-5 space-y-6">
            <Stack direction="column" gap="md" className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary w-fit border border-primary/10">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <Text size="xs" color="primary" weight="bold" className="uppercase tracking-widest font-semibold">
                  {data.contact.kicker}
                </Text>
              </div>
              <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight tracking-tight">
                {data.contact.headline}
              </Heading>
              <Text size="md" className="text-stone-600 leading-relaxed font-light">
                {data.contact.description}
              </Text>
            </Stack>

            <Stack direction="column" gap="md" className="space-y-4 border-t border-stone-100 pt-6">
              {location?.phone && (
                <Link
                  href={`tel:${location.phone.replace(/[^+0-9]/g, "")}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon name="Phone" size="sm" className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{data.contact.phoneLabel}</Text>
                    <Text size="md" weight="bold" className="text-stone-900 group-hover:text-primary transition-colors">{location.phone}</Text>
                  </Stack>
                </Link>
              )}
              {location?.email && (
                <Link
                  href={`mailto:${location.email}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon name="Mail" size="sm" className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">Email us</Text>
                    <Text size="md" weight="bold" className="text-stone-900 group-hover:text-primary transition-colors">{location.email}</Text>
                  </Stack>
                </Link>
              )}
              {location?.streetAddress && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Icon name="MapPin" size="sm" color="primary" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">Our office</Text>
                    <Text size="md" weight="bold" className="text-stone-900">
                      {location.streetAddress}{location.addressLocality ? `, ${location.addressLocality}` : ""}{location.addressRegion ? `, ${location.addressRegion}` : ""}
                    </Text>
                  </Stack>
                </div>
              )}
            </Stack>
          </Stack>

          {/* Right Column: Contact form (7 cols) */}
          <div className="lg:col-span-7 w-full">
            <Surface pad="xl" radius="2xl" border className="bg-stone-50/50 border-stone-200/60 shadow-sm p-8 hover:border-primary/40 transition-all duration-300">
              <CityContactForm brand={brand} location={location} />
            </Surface>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
