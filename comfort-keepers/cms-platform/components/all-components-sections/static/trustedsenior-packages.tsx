import { Surface, Container, Button } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorPackagesProps {
  packages: LocationData["packages"];
  cityLabel: string;
}

export function TrustedSeniorPackages({ packages, cityLabel }: TrustedSeniorPackagesProps) {
  if (!packages) return null;

  return (
    <Surface pad="2xl" variant="default" className="border-t border-stone-200/50 bg-[#FAF7F2]">
      <Container size="lg" padX="lg">
        <div className="flex flex-col items-center text-center gap-4 mb-14 max-w-[36rem] mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[10px] text-primary font-bold uppercase tracking-[0.15em]">
            {packages.kicker}
          </span>
          <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-900 mt-2">
            {packages.title}
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed font-light">
            {packages.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.tiers.map((tier, i) => (
            <Surface key={i} pad="xl" radius="2xl" border className="bg-white hover:border-primary hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-full group">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] text-primary font-black uppercase tracking-wider block">
                    {tier.hours}
                  </span>
                  <h3 className="font-display font-black text-lg text-stone-900 group-hover:text-primary transition-colors">
                    {tier.title}
                  </h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  {tier.desc}
                </p>
                <div className="h-[1px] bg-stone-100" />
                <ul className="space-y-2">
                  {tier.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-stone-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-8">
                <Button variant="solid" size="sm" className="w-full" href="#contact-form">
                  Inquire for {cityLabel}
                </Button>
              </div>
            </Surface>
          ))}
        </div>
      </Container>
    </Surface>
  );
}
