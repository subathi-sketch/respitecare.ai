import { Container } from "@/components/primitives";
import { BrandImage } from "./media";
import { a11yTheme, outlineActionClass } from "./theme";

export function RespiteCareAbout() {
  return (
    <main style={a11yTheme} className="bg-[#f8f4ff] text-[#251739]">
      <section className="py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="space-y-6">
              <h1 className="max-w-[12ch] font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
                About these guides
              </h1>
              <p className="max-w-[34rem] text-lg leading-relaxed text-[#584a65] sm:text-xl">
                If you’re arranging a break from caregiving, these guides explain where care can take place and what to ask before a first visit.
              </p>
              <a href="/#planning-respite" className={outlineActionClass}>Plan a visit <span aria-hidden="true">→</span></a>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#eae0f6]">
              <BrandImage src="/assets/respite-stock-about-800.webp" sources="/assets/respite-stock-about-480.webp 480w, /assets/respite-stock-about-800.webp 800w, /assets/respite-stock-about-1100.webp 1100w" alt="A younger woman helping an older woman use a phone in a park" sizes="(min-width: 1280px) 620px, (min-width: 1024px) 45vw, 92vw" priority />
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Where to start" className="border-t border-[#dfd4ef] bg-white py-8 md:py-10">
        <Container size="lg" padX="lg">
          <ul className="space-y-4 text-lg">
            <li><a href="/#respite-options" className="inline-flex min-h-11 items-center font-bold text-[#176447] underline underline-offset-4">Trying to cover a few hours? Compare care settings.</a></li>
            <li><a href="/handbooks/talking-with-siblings-about-sharing-the-load" className="inline-flex min-h-11 items-center font-bold text-[#176447] underline underline-offset-4">Sharing the week with family? See how to divide tasks with siblings.</a></li>
          </ul>
        </Container>
      </section>

      <section aria-labelledby="before-contact-title" className="border-t border-[#dce8de] bg-[#f5f8f3] py-10 md:py-16">
        <Container size="lg" padX="lg">
          <div className="max-w-[48rem]">
            <h2 id="before-contact-title" className="font-display text-3xl font-bold tracking-tight text-[#104b35] sm:text-4xl">Before you contact a respite program</h2>
            <p className="mt-3 leading-relaxed text-[#584a65]">Have your ZIP code and preferred dates handy. Describe what help you’re looking for, then ask what else the program needs to know.</p>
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
