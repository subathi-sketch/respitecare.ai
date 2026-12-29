import Link from "next/link";
import { Surface, Container, Stack, Heading, Text, Icon } from "@/components/primitives";
import { CityContactForm } from "@/components/contact/city-contact-form";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import type { LocationData } from "../types";

export function RespiteCareContact({ 
  location, 
  brand,
  data
}: { 
  location: Location | null;
  brand: Brand;
  data: LocationData;
}) {
  return (
    <Surface id="contact-form" pad="2xl" variant="default" className="border-y border-slate-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Contact Info */}
          <Stack direction="column" gap="xl">
            <Stack direction="column" gap="md">
              <Text size="xs" color="primary" weight="bold" className="uppercase tracking-[0.3em]">
                {data.contact.kicker}
              </Text>
              <Heading level={2} size="xl" weight="bold" className="text-slate-900 leading-tight">
                {data.contact.headline}
              </Heading>
              <Text size="lg" className="text-slate-600 leading-relaxed font-light">
                {data.contact.description}
              </Text>
            </Stack>

            <Stack direction="column" gap="md">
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
                    <Text size="md" weight="bold" className="text-slate-900 group-hover:text-primary transition-colors">{location.phone}</Text>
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
                    <Text size="md" weight="bold" className="text-slate-900 group-hover:text-primary transition-colors">{location.email}</Text>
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
                    <Text size="md" weight="bold" className="text-slate-900">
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
