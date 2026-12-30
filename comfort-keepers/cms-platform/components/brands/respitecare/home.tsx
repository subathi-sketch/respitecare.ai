import Link from "next/link";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import { getBlogPostsForBrand, getTopicsForBrand } from "@/lib/wp/blog-loader";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/primitives";
import { RespiteCareBlogList } from "./blog";
import { BrandImage } from "./media";
import { a11yTheme, outlineActionClass } from "./theme";

const questions = [
  {
    id: "where-care-happens",
    question: "Where can respite care take place?",
    answer: "Respite care can happen at home, in an adult day program, or during a short stay in a care facility. Ask what support each setting offers and what information it needs before the visit.",
  },
  {
    id: "how-long",
    question: "How long does respite care last?",
    answer: "It can cover a short break or several days. Ask about minimum visit lengths, scheduling, and availability before making plans.",
  },
  {
    id: "what-to-ask",
    question: "What should I ask before arranging respite care?",
    answer: "Share the dates and type of support you need. Ask who will provide care, which tasks they can handle, what the visit will cost, and who to contact if plans change.",
  },
];

const homeUrl = "https://respitecare.ai";
const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      url: homeUrl,
      name: "RespiteCare.ai",
      inLanguage: "en-US",
      publisher: { "@id": `${homeUrl}#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${homeUrl}#webpage`,
      url: homeUrl,
      name: "What is respite care?",
      inLanguage: "en-US",
      isPartOf: { "@id": `${homeUrl}#website` },
      mainEntity: questions.map(({ id, question, answer }) => ({
        "@type": "Question",
        "@id": `${homeUrl}/#${id}`,
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export async function RespiteCareHome({ brand, location }: BrandTemplateProps) {
  const [guides, topics] = await Promise.all([
    getBlogPostsForBrand(brand.databaseId, { kindSlug: "guide", subdomain: null }),
    getTopicsForBrand(brand.databaseId, { subdomain: null }),
  ]);

  return (
    <main style={a11yTheme}>
      <JsonLd data={homeSchema} />
      <section id="what-is-respite-care" className="scroll-mt-32 border-b border-[#dce8de] bg-[#faf7f0] py-8 sm:py-12 lg:py-16">
        <Container size="lg" padX="lg">
          <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
            <div className="lg:py-4">
              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[#104b35] sm:text-5xl">What is respite care?</h1>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-text-muted">
                Respite care is short-term care that gives family caregivers a break. It can take place at home, in an adult day program, or during a short stay in a care facility.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a href="#find-help" className="inline-flex min-h-12 items-center rounded-lg bg-[#176447] px-5 py-3 font-bold text-white transition-colors hover:bg-[#104b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176447]">Find local caregiver support</a>
                <a href="#respite-questions" className={outlineActionClass}>
                  Common respite care questions
                  <span aria-hidden="true" className="text-lg leading-none">↓</span>
                </a>
              </div>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-xl bg-[#e4f5eb] sm:aspect-[3/2] lg:aspect-[5/4]">
              <BrandImage src="/assets/respite-stock-home-800.webp" sources="/assets/respite-stock-home-480.webp 480w, /assets/respite-stock-home-800.webp 800w, /assets/respite-stock-home-1100.webp 1100w" alt="A caregiver assisting an older woman at home" sizes="(min-width: 1280px) 620px, (min-width: 1024px) 45vw, 92vw" priority />
            </div>
          </div>
        </Container>
      </section>

      <div className="border-b border-[#dce8de] bg-[#f5f8f3]">
        <Container size="lg" padX="lg">
          <nav aria-label="On this page">
            <ul className="grid grid-cols-2 gap-2 py-3 sm:flex sm:flex-wrap">
              {[
                ["what-is-respite-care", "What is respite care?"],
                ["care-guides", "Respite care guides"],
                ["why-respite-care", "Why families use it"],
                ["respite-options", "Compare care options"],
                ["planning-respite", "Plan a respite visit"],
                ["respite-questions", "Common questions"],
                ["find-help", "Local caregiver support"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-center justify-center rounded-lg border border-[#dce8de] bg-white px-3 py-2 text-center text-sm font-semibold text-[#104b35] hover:bg-[#e4f5eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176447]">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>

      <RespiteCareBlogList
        brand={brand}
        location={location}
        kindAlias="handbooks"
        kindSlug="guide"
        posts={guides}
        availableTopics={topics}
        activeTopicSlug={null}
        embedded
      />

      <Container size="lg" padX="lg">
        <div className="pt-8">
          <section className="flex flex-col items-start rounded-2xl border border-[#dce8de] bg-[#faf7f0] p-5 sm:p-7">
              <h3 className="font-display text-2xl font-bold text-[#104b35]">Caregiver stories</h3>
              <p className="mt-3 flex-1 leading-relaxed text-text-muted">Explore family caregivers’ experiences sharing responsibilities, asking for support, and making time for a break.</p>
              <Link href="/caregivers" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[#176447] px-4 py-2 font-semibold text-white hover:bg-[#104b35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#176447]">Read caregiver stories</Link>
            </section>
        </div>
      </Container>

      <section id="why-respite-care" aria-labelledby="why-respite-care-title" className="scroll-mt-32 py-8 sm:py-12">
        <Container size="lg" padX="lg">
          <div className="overflow-hidden rounded-3xl border border-[#dce8de]">
            <div className="bg-[#104b35] px-5 py-6 sm:px-8 sm:py-8">
              <h2 id="why-respite-care-title" className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Why do families use respite care?</h2>
            </div>
            <div className="bg-[#f5f8f3] p-5 sm:p-8">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#dce8de] bg-white p-5 sm:p-6">
                  <h3 className="font-display text-xl font-bold text-text">Take time for yourself</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">Families use respite care to share caregiving responsibilities for a set period. A break can give a caregiver time to rest or handle other commitments while the person they care for receives temporary support.</p>
                </div>
                <div className="rounded-xl border border-[#dce8de] bg-white p-5 sm:p-6">
                  <h3 className="font-display text-xl font-bold text-text">Plan for time away</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">It can help when you need a one-time break, want time away on a regular schedule, or need someone to step in while you travel. Start by listing the dates, daily routines, and tasks you need covered.</p>
                </div>
              </div>
              <a href="https://www.nia.nih.gov/health/caregiving/what-respite-care" className={`mt-4 ${outlineActionClass}`}>National Institute on Aging guide to respite care</a>
            </div>
          </div>
        </Container>
      </section>

      <section id="respite-options" aria-labelledby="respite-options-title" className="scroll-mt-32 border-t border-[#dce8de] bg-[#f5f8f3] py-10 sm:py-14">
        <Container size="lg" padX="lg">
          <h2 id="respite-options-title" className="font-display text-3xl font-bold tracking-tight text-[#104b35] sm:text-4xl">What are the types of respite care?</h2>
          <dl className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="min-w-0 rounded-xl border border-[#dce8de] border-t-4 border-t-[#176447] bg-white p-5 sm:p-6">
              <dt className="font-display text-xl font-bold text-text">In-home respite care</dt>
              <dd className="mt-3 leading-relaxed text-text-muted">Someone comes to your home for an agreed period. Ask which daily tasks they can help with and whether they can follow your family member’s usual routine.</dd>
            </div>
            <div className="min-w-0 rounded-xl border border-[#dce8de] border-t-4 border-t-[#176447] bg-white p-5 sm:p-6">
              <dt className="font-display text-xl font-bold text-text">Adult day programs</dt>
              <dd className="mt-3 leading-relaxed text-text-muted">Your family member spends part of the day at a program and returns home afterward. Ask about drop-off times, transportation, meals, activities, and the support available during the day.</dd>
            </div>
            <div className="min-w-0 rounded-xl border border-[#dce8de] border-t-4 border-t-[#176447] bg-white p-5 sm:p-6">
              <dt className="font-display text-xl font-bold text-text">Short stays</dt>
              <dd className="mt-3 leading-relaxed text-text-muted">Your family member stays away from home overnight. Ask what to bring, how staff handle daily routines, and who will contact you if your family member needs extra support.</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section id="planning-respite" aria-labelledby="planning-respite-title" className="scroll-mt-32 border-y border-[#dce8de] bg-[#faf7f0] py-10 lg:py-14">
        <Container size="lg" padX="lg">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-12">
            <div className="space-y-4">
              <h2 id="planning-respite-title" className="font-display text-3xl font-bold tracking-tight text-text">How to plan a respite care visit</h2>
              <p className="max-w-prose leading-relaxed text-text-muted">Start with the break you need, then work out what support your family member will need while you are away.</p>
              <a href="#respite-options" className={outlineActionClass}>Compare respite care options <span aria-hidden="true">↑</span></a>
            </div>
            <ol role="list" className="divide-y divide-[#dce8de] rounded-2xl border border-[#dce8de] bg-white px-5 sm:px-7">
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#e4f5eb] text-sm font-bold text-[#104b35]">1</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-text">Choose a setting</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">Choose an option that fits the time you need away and your family member’s routine. If possible, discuss the options together before booking.</p>
                </div>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#e4f5eb] text-sm font-bold text-[#104b35]">2</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-text">Write a handoff</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">List the hours needed, everyday routines, mobility and communication needs, and who to call if plans change. Ask which tasks the program can handle.</p>
                </div>
              </li>
              <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 py-5 sm:gap-4">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#e4f5eb] text-sm font-bold text-[#104b35]">3</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-text">Confirm the total cost</h3>
                  <p className="mt-2 leading-relaxed text-text-muted">Request a written estimate. Ask about minimum visit times, transportation, weekend charges, and cancellation fees before you book.</p>
                </div>
              </li>
            </ol>
          </div>
        </Container>
      </section>

      <section id="respite-questions" aria-labelledby="respite-questions-title" className="scroll-mt-32 border-y border-[#dce8de] bg-[#f5f8f3] py-10 lg:py-14">
        <Container size="lg" padX="lg">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
            <h2 id="respite-questions-title" className="max-w-[22rem] font-display text-3xl font-bold tracking-tight text-[#104b35] sm:text-4xl">Common respite care questions</h2>
            <div className="space-y-3">
              {questions.map(({ id, question, answer }, index) => (
                <details key={id} id={id} open={index === 0} className="group scroll-mt-32 rounded-xl border border-[#dce8de] bg-white">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 font-display text-lg font-bold text-[#104b35] hover:bg-[#edf5ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176447] sm:px-5 [&::-webkit-details-marker]:hidden">
                    {question}
                    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e4f5eb]">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="border-t border-[#dce8de] px-4 py-4 leading-relaxed text-text-muted sm:px-5">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container size="lg" padX="lg">
        <div className="py-10 lg:py-14">
          <section id="find-help" className="grid scroll-mt-32 gap-6 rounded-2xl bg-[#104b35] p-6 text-white sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div className="max-w-prose space-y-3">
              <h2 className="font-display text-3xl font-bold">Find local caregiver support</h2>
              <p className="leading-relaxed text-[#e4f5eb]">The federal Eldercare Locator connects older adults and caregivers with local services. It is a public service of the U.S. Administration for Community Living.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="tel:+18006771116" className="inline-flex min-h-12 items-center rounded-lg bg-white px-4 py-2 font-bold text-[#104b35] hover:bg-[#e4f5eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call 1-800-677-1116</a>
              <a href="https://eldercare.acl.gov/home" className="inline-flex min-h-12 items-center rounded-lg border border-white bg-transparent px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Visit Eldercare Locator</a>
            </div>
          </section>

        </div>
      </Container>
    </main>
  );
}
