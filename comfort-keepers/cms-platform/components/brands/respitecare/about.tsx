import { Container, Button, Icon } from "@/components/primitives";
import { BrandImage } from "./media";
import { a11yTheme, outlineActionClass } from "./theme";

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
                <a href="/contact" className={outlineActionClass}>
                  Find contact options <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#eae0f6]">
              <BrandImage src="/assets/respite-stock-about-800.webp" sources="/assets/respite-stock-about-480.webp 480w, /assets/respite-stock-about-800.webp 800w, /assets/respite-stock-about-1100.webp 1100w" alt="A younger woman helping an older woman use a phone in a park" sizes="(min-width: 1280px) 620px, (min-width: 1024px) 45vw, 92vw" priority />
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="why-we-exist" className="border-y border-[#dce8de] bg-[#f5f8f3] py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <div className="rounded-2xl bg-[#104b35] p-6 text-white sm:p-8">
              <h2 id="why-we-exist" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Why we exist</h2>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-[#e4f5eb]">
                A change in someone’s care can leave families looking for answers in the middle of a hard week.
                We publish plain-language guides and caregiver stories to help you understand respite care
                and prepare for your next conversation.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dce8de] bg-white p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#104b35]">How to use the guides</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-[#584a65] marker:font-bold marker:text-[#176447]">
                <li>Compare care settings.</li>
                <li>Write down the hours and daily tasks you need covered.</li>
                <li>Ask local programs about scheduling, costs, and what happens if you need to change the visit.</li>
              </ol>
              <a href="/#planning-respite" className={`mt-5 ${outlineActionClass}`}>Read the respite care planning checklist</a>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="family-expectations" className="py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="grid gap-6 rounded-2xl border border-[#dfd4ef] bg-white p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
            <h2 id="family-expectations" className="max-w-sm font-display text-3xl font-bold tracking-tight sm:text-4xl">What families can expect</h2>
            <ul className="divide-y divide-[#dfd4ef]">
              {values.map((value) => (
                <li key={value.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <span aria-hidden="true" className="inline-flex rounded-lg bg-[#e4f5eb] p-2.5"><Icon name={value.icon} size="md" color="primary" /></span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{value.title}</h3>
                    <p className="mt-1 leading-relaxed text-[#584a65]">{value.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="before-contact-title" className="border-t border-[#dce8de] bg-[#f5f8f3] py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="max-w-[48rem]">
            <h2 id="before-contact-title" className="font-display text-3xl font-bold tracking-tight text-[#104b35] sm:text-4xl">Before you contact a respite program</h2>
            <p className="mt-3 leading-relaxed text-[#584a65]">Have your ZIP code, preferred dates, and the kind of help you need ready. That gives the program enough information to tell you whether it can help.</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#584a65] marker:text-[#176447]">
              <li>Ask what happens if the caregiver is unavailable or you need to cancel.</li>
              <li>Check whether your family member can visit or meet the caregiver before the first appointment.</li>
              <li>Ask who to contact if your family member’s needs change during the visit.</li>
            </ul>
            <a href="/#find-help" className={`mt-5 ${outlineActionClass}`}>Find local caregiver support <span aria-hidden="true">→</span></a>
          </div>
        </Container>
      </section>
    </main>
  );
}
