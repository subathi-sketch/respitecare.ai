import Link from "next/link";
import { Surface, Container, Stack, Heading, Text, Icon } from "@/components/primitives";
import { CityContactForm } from "@/components/contact/city-contact-form";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { LocationData } from "../types";

export function VeteransCareContact({
  location,
  brand,
  data
}: {
  location?: any;
  brand: Brand;
  data: LocationData;
}) {
  return (
    <Surface id="contact-form" pad="none" className="py-20 md:py-28 border-t border-stone-100 bg-white">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-start">
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="md">
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.25em] text-[#B45F3E]">
                {data.contact.kicker}
              </Text>
              <Heading level={2} size="xl" weight="bold" className="text-stone-900 leading-tight">
                {data.contact.headline}
              </Heading>
              <Text size="lg" className="text-stone-600 leading-relaxed font-light">
                {data.contact.description}
              </Text>
            </Stack>

            <Stack direction="column" gap="md" className="space-y-2">
              {location?.phone && (
                <Link
                  href={`tel:${location.phone.replace(/[^+0-9]/g, "")}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#B45F3E]/10 flex items-center justify-center group-hover:bg-[#B45F3E] transition-colors duration-300">
                    <Icon name="Phone" size="sm" className="text-[#B45F3E] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{data.contact.phoneLabel}</Text>
                    <Text size="md" weight="bold" className="text-stone-900 group-hover:text-[#B45F3E] transition-colors">{location.phone}</Text>
                  </Stack>
                </Link>
              )}
              {location?.email && (
                <Link
                  href={`mailto:${location.email}`}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#B45F3E]/10 flex items-center justify-center group-hover:bg-[#B45F3E] transition-colors duration-300">
                    <Icon name="Mail" size="sm" className="text-[#B45F3E] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">
                      {data.contact.emailLabel ?? "Email us"}
                    </Text>
                    <Text size="md" weight="bold" className="text-stone-900 group-hover:text-[#B45F3E] transition-colors">{location.email}</Text>
                  </Stack>
                </Link>
              )}
              {location?.streetAddress && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#B45F3E]/10 flex items-center justify-center">
                    <Icon name="MapPin" size="sm" className="text-[#B45F3E]" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">
                      {data.contact.addressLabel ?? "Our office"}
                    </Text>
                    <Text size="md" weight="bold" className="text-stone-900">
                      {location.streetAddress}{location.addressLocality ? `, ${location.addressLocality}` : ""}{location.addressRegion ? `, ${location.addressRegion}` : ""}
                    </Text>
                  </Stack>
                </div>
              )}
            </Stack>
          </Stack>

          <Surface variant="default" radius="2xl" border className="p-xl bg-white shadow-2xl shadow-stone-200/60 border-stone-100">
            <CityContactForm brand={brand} location={location} />
          </Surface>
        </div>
      </Container>
    </Surface>
  );
}
