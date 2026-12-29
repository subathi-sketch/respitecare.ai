import Link from "next/link";
import { Container, Surface, Stack, Text, Icon } from "@/components/primitives";
import { CityContactForm } from "@/components/contact/city-contact-form";
import type { LocationData } from "../types";

export function ElderCareContact({
  location,
  brand,
  data,
}: {
  location: any;
  brand: any;
  data: LocationData;
}) {
  if (!data.contact) return null;

  const {
    kicker,
    headline,
    description,
    phoneLabel = "Speak to us",
    emailLabel = "Email support",
    addressLabel = "Our office",
  } = data.contact;

  return (
    <Surface id="contact-form" pad="2xl" variant="default" className="bg-[#DCCCAC]/20 border-y border-[#DCCCAC]/40">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <Stack direction="column" gap="xl">
            <div className="space-y-6">
              <Text size="xs" weight="bold" className="uppercase tracking-[0.4em] text-[#99ad7a]">{kicker}</Text>
              <h2 className="font-display font-black text-3xl md:text-4xl lg:text-6xl text-gray-900 leading-[1.1] tracking-tight break-words">
                {headline}
              </h2>
              <p className="text-gray-600 text-xl leading-relaxed max-w-[32rem]">
                {description}
              </p>
            </div>

            <Stack direction="column" gap="md">
              {location?.phone && (
                <Link
                  href={`tel:${location.phone.replace(/[^\+0-9]/g, "")}`}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#99ad7a]/10 flex items-center justify-center group-hover:bg-[#99ad7a] transition-colors duration-300">
                    <Icon name="Phone" size="sm" className="text-[#99ad7a] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{phoneLabel}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900 group-hover:text-[#99ad7a] transition-colors">{location.phone}</Text>
                  </Stack>
                </Link>
              )}
              {location?.email && (
                <Link
                  href={`mailto:${location.email}`}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#99ad7a]/10 flex items-center justify-center group-hover:bg-[#99ad7a] transition-colors duration-300">
                    <Icon name="Mail" size="sm" className="text-[#99ad7a] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{emailLabel}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900 group-hover:text-[#99ad7a] transition-colors">{location.email}</Text>
                  </Stack>
                </Link>
              )}
              {location?.streetAddress && (
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#99ad7a]/10 flex items-center justify-center">
                    <Icon name="MapPin" size="sm" className="text-[#99ad7a]" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{addressLabel}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900">
                      {location.streetAddress}{location.addressLocality ? `, ${location.addressLocality}` : ""}{location.addressRegion ? `, ${location.addressRegion}` : ""}
                    </Text>
                  </Stack>
                </div>
              )}
            </Stack>
          </Stack>

          {/* Right: Form Embed */}
          <div>
            <CityContactForm brand={brand} location={location} />
          </div>
        </div>
      </Container>
    </Surface>
  );
}
