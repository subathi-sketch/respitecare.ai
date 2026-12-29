import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface SeniorCompanionChooseProps {
  choose: LocationData["choose"];
  cityLabel: string;
}

export function SeniorCompanionChoose({ choose, cityLabel }: SeniorCompanionChooseProps) {
  if (!choose) return null;

  return (
    <Surface pad="xl" variant="default" className="bg-[#FAF9F5] border-b border-stone-100">
      <Container size="lg" padX="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
          <div className="lg:col-span-5 text-left">
            <h2 className="font-display font-black text-lg md:text-2xl lg:text-3xl text-stone-900 tracking-tight leading-none">
              {choose.title.split("<br />").map((text, idx) => (
                <span key={idx}>
                  {text}
                  {idx < choose.title.split("<br />").length - 1 && <br />}
                </span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-7 text-left lg:border-l lg:border-stone-200/80 lg:pl-10">
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              {choose.description}
            </p>
          </div>
        </div>
      </Container>
    </Surface>
  );
}
