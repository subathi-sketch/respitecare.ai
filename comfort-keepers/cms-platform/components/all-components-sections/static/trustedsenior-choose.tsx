import { Surface, Container } from "@/components/primitives";
import type { LocationData } from "@/components/all-components-sections/types";

interface TrustedSeniorChooseProps {
  choose: LocationData["choose"];
  cityLabel: string;
}

export function TrustedSeniorChoose({ choose, cityLabel }: TrustedSeniorChooseProps) {
  if (!choose) return null;

  return (
    <Surface pad="xl" variant="default" className="bg-[#FAF9F5] border-b border-stone-100">
      <Container size="md" padX="lg">
        <div className="text-center py-6">
          <h2 className="font-display font-black text-lg md:text-2xl lg:text-3xl text-stone-900 tracking-tight">
            {choose.title}
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed font-light mt-4 max-w-[38rem] mx-auto">
            {choose.description}
          </p>
        </div>
      </Container>
    </Surface>
  );
}
