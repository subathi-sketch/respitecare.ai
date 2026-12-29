import Link from "next/link";
import NextImage from "next/image";
import { BookOpen, CheckCircle2, Locate, MapPin, Sparkles } from "lucide-react";
import { Container } from "@/components/primitives";
import { brandTitleName } from "@/lib/seo/metadata";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { BlogPostSummary } from "@/lib/wp/blog-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getFaqsForBrand } from "@/lib/wp/content-loader";
import { getLocationsForBrand } from "@/lib/wp/location-loader";
import { JournalBrowser, type BrowserPost } from "./islands/journal-browser";
import { CarePlanner } from "./islands/care-planner";
import { LocationFinder, type FinderLocation } from "./islands/location-finder";
import { FaqAccordion, type AccordionFaq } from "./islands/faq-accordion";

const PILLARS = [
  {
    num: "01",
    title: "Intellectual & Emotional Connection",
    sub: "Mental Agility & Comradeship",
    desc: "Combating loneliness through deep conversational companionship, legacy journaling, custom board games, and guided memory stimulation designed specifically to preserve cognitive health.",
    color: "bg-primary/10 text-primary",
    border: "hover:border-primary/30",
  },
  {
    num: "02",
    title: "Physical Vitality & Nutrition",
    sub: "Mobility Support & Prepared Meals",
    desc: "Promoting customized physical mobility, safe strength exercises, transport to local outings, and fresh diet-aligned meal preparations that maintain health and energy levels.",
    color: "bg-accent/10 text-[#9a3412]",
    border: "hover:border-accent/30",
  },
  {
    num: "03",
    title: "Advocacy & Home Safety Audits",
    sub: "Absolute Fall Protection",
    desc: "Comprehensive room-by-room environmental safety audits, medication coordination with physicians, and proactive light housekeeping that ensures a secure hazard-free home environment.",
    color: "bg-stone-900 text-stone-50",
    border: "hover:border-stone-900",
  },
];

const CREDENTIALS = [
  {
    title: "Elite Academy Training",
    desc: "Every caregiver participates in ongoing specialized training covering advanced safety care and nutrition science.",
    icon: <BookOpen className="w-5 h-5 text-primary" />,
  },
  {
    title: "Double-Vetted Clearances",
    desc: "We perform nationwide criminal registries check, health screenings, and driving history audits.",
    icon: <Locate className="w-5 h-5 text-primary" />,
  },
  {
    title: "Local Care Oversight",
    desc: "Dedicated coordinate nurse advisors perform routine checks in the household to guarantee safety levels.",
    icon: <MapPin className="w-5 h-5 text-primary" />,
  },
];

const CAREGIVER_AVATARS = [
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60",
];

function formatDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    return d
      .toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })
      .toUpperCase();
  } catch {
    return dateStr;
  }
}

export async function TrustedSeniorCareHome({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;

  const [posts, faqs, locations] = await Promise.all([
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getFaqsForBrand(brand.databaseId),
    getLocationsForBrand(brand.databaseId),
  ]);

  const topics = posts
    .flatMap((p) => p.topics)
    .filter((topic, idx, arr) => arr.findIndex((t) => t.slug === topic.slug) === idx);

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? "caregivers";

  // Identify the single featured post (first item in data payload)
  const featuredPost: BlogPostSummary | null = posts.length > 0 ? posts[0] : null;

  const browserPosts: BrowserPost[] = (featuredPost
    ? posts.filter((p) => p.databaseId !== featuredPost.databaseId)
    : posts
  ).map((post) => ({
    id: post.databaseId,
    href: `/${getAlias(post.kindSlug)}/${post.slug}`,
    title: post.title,
    dek: post.dek,
    dateLabel: formatDate(post.date),
    authorName: post.author?.name || "Caregiver Expert",
    topicName: post.topics.length > 0 ? post.topics[0].name : null,
    topicSlugs: post.topics.map((t) => t.slug),
    image: post.heroImage?.sourceUrl
      ? { src: post.heroImage.sourceUrl, alt: post.heroImage.altText || post.title }
      : null,
  }));

  const finderLocations: FinderLocation[] = locations.map((l) => {
    const cityName = l.addressLocality || l.city.split(",")[0];
    const stateName = l.state || l.addressRegion || "";
    return {
      id: l.databaseId,
      href: `https://${l.slug}.${brand.domain}/`,
      cityName,
      stateName,
      streetAddress: l.streetAddress,
      postalCode: l.postalCode,
    };
  });

  const accordionFaqs: AccordionFaq[] = faqs.map((f) => ({
    id: f.databaseId,
    question: f.question,
    answer: f.answer,
  }));

  const cityLabel = location?.addressLocality || location?.city.split(",")[0] || null;

  return (
    <main className="bg-gradient-to-b from-[#FAF7F2] via-[#FAF9F5] to-[#FCFAF6] min-h-screen relative overflow-hidden text-stone-800 font-sans">
      {/* The hero is a visual bento grid with no visible page headline, so the
          page carries its one h1 for crawlers and screen readers only. */}
      <h1 className="sr-only">
        {brandTitleName(brand)}: vetted, background-checked in-home senior caregivers
      </h1>
      {/* Dynamic organic warm background layers and grid patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#EFEBE6_1px,transparent_1px),linear-gradient(to_bottom,#EFEBE6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none z-0" />
      <div className="absolute top-[-10rem] left-[-10rem] w-[45rem] h-[45rem] rounded-full bg-primary/4 blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[35rem] right-[-15rem] w-[40rem] h-[40rem] rounded-full bg-accent/3 blur-[80px] pointer-events-none z-0" />

      <Container size="lg" padX="lg" className="relative z-10 py-12 md:py-20">
        {/* ================= COMPLETELY UNIQUE BENTO GRID HERO SHOWCASE HUB ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8 mb-10 lg:mb-24 items-stretch">
          {/* Bento Tile 1: Massive Widescreen Featured Spotlight (Spans 2 columns on desktop) */}
          {featuredPost && (
            <div className="lg:col-span-2 relative rounded-[2.5rem] overflow-hidden border border-stone-200/40 shadow-xl bg-stone-950 aspect-auto min-h-[28rem] sm:min-h-0 sm:aspect-[16/10.5] lg:aspect-auto lg:h-[34rem] group flex flex-col justify-end p-6 md:p-12 transform group-hover:translate-y-[-2px] transition-all duration-500">
              {featuredPost.heroImage?.sourceUrl ? (
                <NextImage
                  src={featuredPost.heroImage.sourceUrl}
                  alt={featuredPost.heroImage.altText || featuredPost.title}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover opacity-75 group-hover:opacity-65 transform scale-100 group-hover:scale-105 transition-all duration-[1200ms]"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/25 to-accent/25 opacity-40" />
              )}
              {/* Deep editorial gradient overlay for maximum legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/45 to-transparent pointer-events-none" />

              <div className="relative z-10 flex flex-col items-start gap-4 max-w-[36rem]">
                <div className="inline-flex items-center gap-1.5 bg-primary text-primary-fg text-[9px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-xl shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Spotlight</span>
                </div>

                <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`}>
                  <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl text-stone-50 leading-[1.2] tracking-tight hover:text-primary transition-colors cursor-pointer">
                    {featuredPost.title}
                  </h2>
                </Link>

                {featuredPost.dek && (
                  <p className="text-stone-200/80 text-body-sm font-normal leading-relaxed line-clamp-2">
                    {featuredPost.dek}
                  </p>
                )}

                <div className="flex items-center gap-3 mt-4 pt-5 border-t border-white/10 w-full">
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-extrabold">
                    {formatDate(featuredPost.date)}
                  </span>
                  <span className="text-white/20">|</span>
                  <span className="text-xs text-white/80 font-bold">
                    By {featuredPost.author?.name || "Caregiver Expert"}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Bento Tile 2: Consultation & Call Quick-Action Card (1 Column) */}
          <div className="bg-gradient-to-br from-[#FFFDFB] via-white to-[#FAF9F5] p-10 rounded-[2.5rem] border border-stone-200/50 shadow-xl flex flex-col justify-between relative overflow-hidden lg:h-[34rem] group hover:shadow-2xl transition-all duration-300">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-primary/5 rounded-full pointer-events-none" />
            <div>
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-primary mb-3.5 block">
                Direct Advisor
              </span>

              <h3 className="font-display font-black text-3xl text-stone-950 leading-tight tracking-tight mb-4">
                {cityLabel ? (
                  <>
                    Supporting <br />
                    families in <br />
                    <span className="text-primary italic font-serif font-light">{cityLabel}</span>.
                  </>
                ) : (
                  <>
                    Need a <br />
                    real break <br />
                    from care?
                  </>
                )}
              </h3>

              <p className="text-body-sm text-stone-600 font-normal leading-relaxed max-w-[18rem] mt-3">
                {cityLabel
                  ? `Our localized respite coordinators in ${cityLabel} match care packages that specifically fit your family schedule and weekly requirements.`
                  : "Family care is a marathon, and no one should run alone. We map tailored coordinate support packages to deliver rest to you and comfort to your loved one."}
              </p>
            </div>

            <div className="flex flex-col gap-3 mt-8">
              <a
                href="#locations"
                className="inline-flex items-center justify-center gap-2.5 bg-stone-900 text-stone-50 font-bold uppercase tracking-widest px-6 py-4.5 rounded-2xl text-[10px] hover:bg-primary hover:shadow-md transition-all cursor-pointer text-center duration-300"
              >
                <span>Get Started</span>
              </a>
              <Link
                href="/about"
                prefetch={false}
                className="inline-flex items-center justify-center border border-stone-200 bg-white/60 backdrop-blur-sm rounded-2xl px-6 py-4.5 text-[10px] font-bold text-stone-800 uppercase tracking-widest hover:border-primary hover:text-primary transition-all text-center cursor-pointer duration-300"
              >
                Learn our approach
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SYSTEM CATEGORIZATION, SEARCH & STORYBOARD ================= */}
        <JournalBrowser posts={browserPosts} topics={topics} />

        {/* ================= NEW EXCLUSIVE STATIC SECTION 1: HOLISTIC PILLARS OF CARE PROGRESSION ================= */}
        <section className="my-12 lg:my-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left sticky column */}
            <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Holistic Vision</span>
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-stone-900 leading-[1.1] tracking-tight">
                Our Three Pillars of Senior Living support.
              </h2>
              <p className="text-stone-600 text-body-sm font-normal leading-relaxed max-w-[26rem]">
                We believe true caregiver engagement is more than physical assistance. Our coordinated
                pillars ensure active minds, healthy bodies, and safe homes.
              </p>
              <div className="pt-4 hidden lg:block">
                <div className="w-16 h-1 bg-stone-200 rounded-full" />
              </div>
            </div>

            {/* Right offset overlapping timeline card progression column */}
            <div className="lg:col-span-7 space-y-8 relative">
              {/* Vertical connecting line indicator */}
              <div className="absolute left-10 top-8 bottom-8 w-[1px] bg-stone-200/80 pointer-events-none" />

              {PILLARS.map((p, idx) => (
                <div
                  key={idx}
                  className={`relative pl-20 pr-8 py-8 bg-white border border-stone-200/40 rounded-[2rem] shadow-sm transition-all duration-500 hover:shadow-lg hover:translate-y-[-2px] group ${p.border}`}
                >
                  {/* Floating Number Badge connected to the timeline line */}
                  <div
                    className={`absolute left-4 top-8 w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-xs transition-transform duration-500 group-hover:scale-115 shadow-sm ${p.color}`}
                  >
                    {p.num}
                  </div>

                  <div className="space-y-2">
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-stone-600 block">
                      {p.sub}
                    </span>
                    <h3 className="font-display font-bold text-stone-900 text-lg leading-snug group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-stone-600 text-body-sm font-normal leading-relaxed pt-2">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= NEW EXCLUSIVE STATIC SECTION 2: INTERACTIVE CARE CALCULATOR WIDGET ================= */}
        <CarePlanner />

        {/* ================= NEW EXCLUSIVE STATIC SECTION 3: ELITE CAREGIVER PROMISE & TRUST PANEL ================= */}
        <section className="my-12 lg:my-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
            {/* Left Column: Bold Asymmetrical Dark Panel */}
            <div className="lg:col-span-7 bg-stone-950 text-stone-50 p-10 md:p-14 rounded-[2.5rem] shadow-xl flex flex-col justify-between relative overflow-hidden group">
              {/* Subtle accent glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/8 rounded-full blur-[80px]" />

              <div className="space-y-6">
                <span className="inline-flex items-center gap-1.5 bg-primary text-primary-fg text-[9px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-xl">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>The Trusted Pledge</span>
                </span>

                <h3 className="font-display font-black text-3xl md:text-4xl text-stone-100 leading-tight tracking-tight max-w-[28rem]">
                  We hire for heart. <br />
                  Skill is trained, but <br />
                  <span className="text-[#e9bcc3] italic font-serif font-light">
                    kindness is absolute
                  </span>
                  .
                </h3>

                <p className="text-stone-300 text-body-sm font-normal leading-relaxed max-w-[24rem]">
                  Our selection standard is incredibly rigorous. We accept less than 5% of all physical
                  caregiver applicants, verifying background clearances and hosting continuing education
                  programs in our Specialized Academy.
                </p>
              </div>

              <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/10">
                <div className="flex -space-x-4">
                  {CAREGIVER_AVATARS.map((url, idx) => (
                    <div
                      key={idx}
                      className="w-10 h-10 rounded-full border-2 border-stone-950 overflow-hidden relative shadow-md"
                    >
                      {/* Plain <img>: images.unsplash.com is not in next.config remotePatterns */}
                      <img
                        src={url}
                        alt="Expert caregiver profile"
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] text-stone-100 font-bold">
                    100% Fully Vetted Caregivers
                  </span>
                  <span className="text-[9px] text-stone-400">
                    Insured, Bonded, and background checked
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Staggered Credential Medal Grid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 items-stretch">
              {CREDENTIALS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[2rem] border border-stone-200/40 p-6 flex items-start gap-4 hover:border-primary/25 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center border border-stone-100 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <span className="font-display font-bold text-stone-900 text-body-md font-bold group-hover:text-primary transition-colors">
                      {item.title}
                    </span>
                    <p className="text-stone-600 text-body-sm font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= COMPLETELY REDESIGNED CENTRALIZED LOCATIONS FINDER ================= */}
        {!location && finderLocations.length > 0 && (
          <LocationFinder locations={finderLocations} pageSize={6} />
        )}

        {/* ================= COMPLETELY UNIQUE FAQ ACCORDION DECK (2-COLUMN GRID) ================= */}
        {accordionFaqs.length > 0 && <FaqAccordion faqs={accordionFaqs} />}
      </Container>
    </main>
  );
}
export default TrustedSeniorCareHome;
