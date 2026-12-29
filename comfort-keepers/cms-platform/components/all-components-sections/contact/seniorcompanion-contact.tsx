import { Surface, Container, Icon } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";
import { CityContactForm } from "@/components/contact/city-contact-form";

interface SeniorCompanionContactProps {
  contact: LocationData["contact"];
  cityLabel: string;
  location: any;
  brand: any;
  cityName: string;
  stateName: string;
}

export function SeniorCompanionContact({
  contact,
  cityLabel,
  location,
  brand,
  cityName,
  stateName,
}: SeniorCompanionContactProps) {
  if (!contact) return null;

  return (
    <Surface id="contact-form" pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF9F5]">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start py-8">

          {/* Left Column: Local Office Coordinates & Metadata */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-8">
            <div className="space-y-4">
              <span className="text-[9px] text-primary font-black uppercase tracking-widest block text-primary">
                {contact.kicker}
              </span>
              <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-900 leading-tight tracking-tight">
                {contact.headline}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed font-light">
                {contact.description}
              </p>
            </div>

            <div className="space-y-4">
              {location?.streetAddress && (
                <div className="flex items-start gap-4 p-5 bg-white border border-stone-200/40 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center border border-stone-100 shrink-0">
                    <Icon name="MapPin" size="sm" color="primary" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-stone-400 font-black uppercase tracking-wider block">Our Location</span>
                    <span className="text-xs font-bold text-stone-900 leading-normal">
                      {location.streetAddress}, {cityName}, {stateName} {location.postalCode}
                    </span>
                  </div>
                </div>
              )}
              {location?.email && (
                <a
                  href={`mailto:${location.email}`}
                  className="flex items-start gap-4 p-5 bg-white border border-stone-200/40 rounded-2xl shadow-sm hover:border-primary transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center border border-stone-100 shrink-0 group-hover:bg-primary/5">
                    <Icon name="Mail" size="sm" color="primary" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-stone-400 font-black uppercase tracking-wider block">{contact.phoneLabel}</span>
                    <span className="text-xs font-bold text-stone-900 group-hover:text-primary transition-colors">
                      {location.email}
                    </span>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Intake Form Sheet Card */}
          <div className="lg:col-span-7">
            <Surface variant="default" radius="2xl" border className="p-8 md:p-10 bg-white shadow-xl shadow-stone-200/50">
              <CityContactForm brand={brand} location={location} />
            </Surface>
          </div>

        </div>
      </Container>
    </Surface>
  );
}
