import Link from "next/link";
import { Text } from "@/components/primitives";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import { FormEmbed } from "./form-embed";

export function ContactFormUnavailable({ linkToContact = false }: { linkToContact?: boolean }) {
  return (
    <div className="space-y-3" data-contact-form-missing>
      <Text size="md" color="muted">The online enquiry form is currently unavailable.</Text>
      {linkToContact && (
        <Link href="/contact" className="font-semibold text-primary underline underline-offset-4">
          View contact options
        </Link>
      )}
    </div>
  );
}

export function CityContactForm({
  brand,
  location,
}: {
  brand: Pick<Brand, "contactFormEmbed">;
  location?: Pick<Location, "formData"> | null;
}) {
  const embed = location?.formData?.trim() || brand.contactFormEmbed?.trim();
  return embed ? <FormEmbed html={embed} /> : <ContactFormUnavailable linkToContact />;
}
