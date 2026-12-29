import Link from "next/link";
import { Container, Stack, Text, Icon } from "@/components/primitives";
import { CityContactForm } from "@/components/contact/city-contact-form";
import type { LocationData } from "../types";

export function TwentyFourHomeCareContact({
  location,
  brand,
  data,
}: {
  location: any;
  brand: any;
  data: LocationData;
}) {
  return (
    <section id="contact-form" className="py-12 md:py-16 lg:py-24 bg-white border-y border-gray-55">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact Info */}
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="md">
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
                {data.contact?.kicker || "Get in Touch"}
              </Text>
              <h2 className="font-display font-black text-4xl md:text-6xl text-gray-900 leading-tight">
                {data.contact?.headline}
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed max-w-[32rem]">
                {data.contact?.description}
              </p>
            </Stack>

            <Stack direction="column" gap="md">
              {(location?.phone || brand.contactPhone) && (
                <Link
                  href={`tel:${(location?.phone || brand.contactPhone).replace(/[^\+0-9]/g, "")}`}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon name="Phone" size="sm" className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{data.contact?.phoneLabel || "Call us directly"}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900 group-hover:text-primary transition-colors">{location?.phone || brand.contactPhone}</Text>
                  </Stack>
                </Link>
              )}
              {location?.email && (
                <Link
                  href={`mailto:${location.email}`}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon name="Mail" size="sm" className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{data.contact?.emailLabel || "Email us"}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900 group-hover:text-primary transition-colors">{location.email}</Text>
                  </Stack>
                </Link>
              )}
              {location?.streetAddress && (
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Icon name="MapPin" size="sm" color="primary" />
                  </div>
                  <Stack direction="column" gap="none">
                    <Text size="xs" color="muted" weight="bold" className="uppercase tracking-widest">{data.contact?.addressLabel || "Our office"}</Text>
                    <Text size="lg" weight="bold" className="text-gray-900">
                      {location.streetAddress}{location.addressLocality ? `, ${location.addressLocality}` : ""}{location.addressRegion ? `, ${location.addressRegion}` : ""}
                    </Text>
                  </Stack>
                </div>
              )}
            </Stack>
          </Stack>

          {/* Right: Form Embed */}
          <div className="w-full max-w-[36rem] lg:ml-auto">
            <CityContactForm brand={brand} location={location} />
          </div>
        </div>
      </Container>
    </section>
  );
}
