import { Container, Button, Icon } from "@/components/primitives";
import { BrandImage } from "./media";
import { a11yTheme } from "./theme";

const values = [
  { icon: "Heart", title: "Caregivers first", description: "We focus on the questions families face when they need help caring for someone they love." },
  { icon: "Search", title: "Clear information", description: "We explain the options, the trade-offs, and what families need to confirm with a local office." },
  { icon: "FileText", title: "Practical guidance", description: "Our guides help you prepare for conversations with care teams, local offices, and benefits programs." },
] as const;

export function RespiteCareAbout() {
  return (
    <main style={a11yTheme} className="bg-[#f8f4ff] text-[#251739]">
      <section className="py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="space-y-6">
              <h1 className="max-w-[12ch] font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
                About RespiteCare.ai
              </h1>
              <p className="max-w-[34rem] text-lg leading-relaxed text-[#584a65] sm:text-xl">
                Practical guidance for family caregivers who need time to rest, handle everyday commitments, or plan a break.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/handbooks" variant="solid" radius="full">Browse the guides</Button>
                <a href="/contact" className="font-semibold text-[#176447] underline underline-offset-4">
                  Find contact options
                </a>
              </div>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#eae0f6]">
              <BrandImage src="/assets/respite-about-tea.webp" alt="A woman and her older mother sharing tea at home" sizes="(min-width: 1024px) 46vw, 90vw" className="object-[center_40%]" priority />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-[#dfd4ef] bg-white py-12 md:py-20">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1fr] lg:gap-16">
            <div className="relative order-2 aspect-[5/3] overflow-hidden rounded-2xl bg-[#eae0f6] lg:order-1">
              <BrandImage src="/assets/respite-about-album.webp" alt="An older man and his daughter looking through a photo album" sizes="(min-width: 1024px) 43vw, 90vw" />
            </div>
            <div className="order-1 space-y-4 lg:order-2">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Why we exist</h2>
              <p className="text-lg leading-relaxed text-[#584a65]">
                A change in someone’s care can leave families looking for answers in the middle of a hard week.
                We publish plain-language guides and caregiver stories to help you understand respite care
                and prepare for your next conversation.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container size="lg" padX="lg">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">What families can expect</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="space-y-3 rounded-2xl border border-[#dfd4ef] bg-white p-6">
                <span className="inline-flex rounded-xl bg-[#e4f5eb] p-3"><Icon name={value.icon} size="md" color="primary" /></span>
                <h3 className="font-display text-xl font-bold">{value.title}</h3>
                <p className="leading-relaxed text-[#584a65]">{value.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
