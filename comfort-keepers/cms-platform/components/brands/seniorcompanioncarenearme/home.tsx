import Link from "next/link";
import NextImage from "next/image";
import {
  Compass,
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  Clock,
  User,
  Briefcase,
  Sparkles,
  ShieldCheck,
  Award,
} from "lucide-react";
import { Container, Heading, Text, Stack, Image, Icon } from "@/components/primitives";
import type { BrandTemplateProps } from "@/lib/brands/registry";
import type { BlogPostSummary } from "@/lib/wp/blog-loader";
import {
  getServicesForBrand,
  getTestimonialsForBrand,
  getFaqsForBrand,
} from "@/lib/wp/content-loader";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { canonicalAliasForKind } from "@/lib/brands/routes";
import { getLocationsForBrand } from "@/lib/wp/location-loader";
import { JournalGrid, type JournalPost } from "./islands/journal-grid";
import { LocationFinder, type FinderLocation } from "./islands/location-finder";
import { FaqDeck, type DeckFaq } from "./islands/faq-deck";

const FEATURES = [
  "100% Insured & Bonded",
  "Shared Passion Matching",
  "Flexible Relationship-First Care",
  "Local Coordinate Supervision",
];

const PHILOSOPHY_CARDS = [
  {
    num: "01",
    title: "Shared Passions Indexing",
    desc: "We screen for shared interests like literature, organic gardening, classic chess, music, or regional history.",
  },
  {
    num: "02",
    title: "Conversational Chemistry",
    desc: "We match caregivers who listen intently, comfort, and engage seniors at comfortable cognitive paces.",
  },
  {
    num: "03",
    title: "Insured Physical Coaching",
    desc: "All coordinators are trained to support light physical coordination, home safety layouts, and meal preparation.",
  },
  {
    num: "04",
    title: "Vetted Family Integration",
    desc: "We keep family circles updated with real-time wellness notes, communication logs, and connection schedules.",
  },
];

const DAILY_STEPS = [
  {
    time: "08:00 AM",
    period: "Morning Wake & Nourish",
    desc: "A warm greeting to kickstart the day. Companions assist with light, fresh breakfast prep, medication schedules, and morning hydration checks.",
  },
  {
    time: "01:00 PM",
    period: "Afternoon Walk & Connect",
    desc: "Safely getting outdoors. Companions accompany seniors on relaxing walks, escort them to local senior clubs, or dive into cognitive games and shared histories.",
  },
  {
    time: "06:00 PM",
    period: "Evening Wind-Down & Log",
    desc: "Light meal assembly followed by cozy storytelling, legacy book journaling, and a thorough home safety environment check before departure.",
  },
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

export async function SeniorCompanionCareHome({ brand, location }: BrandTemplateProps) {
  const subdomain = location?.slug ?? null;

  // Concurrent fetch on WordPress schemas
  const [services, testimonials, faqs, posts, locations] = await Promise.all([
    getServicesForBrand(brand.databaseId),
    getTestimonialsForBrand(brand.databaseId),
    getFaqsForBrand(brand.databaseId),
    getBlogPostsForBrand(brand.databaseId, { subdomain }),
    getLocationsForBrand(brand.databaseId),
  ]);
  void testimonials;

  // Canonical alias per kind for this brand (first alias listed in KIND_ROUTES).
  const getAlias = (kindSlug: string | null) =>
    canonicalAliasForKind(brand, kindSlug) ?? "caregivers";

  const featuredPost: BlogPostSummary | null = posts.length > 0 ? posts[0] : null;
  const timelinePosts: JournalPost[] = (featuredPost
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

  const deckFaqs: DeckFaq[] = faqs.map((f) => ({
    id: f.databaseId,
    question: f.question,
    answer: f.answer,
  }));

  const cityLabel = location?.addressLocality || location?.city.split(",")[0] || null;

  return (
    <main className="bg-stone-50/20 min-h-screen relative overflow-hidden text-stone-800 font-sans">
      {/* Premium Backing Gradients */}
      <div className="absolute top-0 right-0 w-[45rem] h-[45rem] rounded-full bg-primary/2 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-[-10rem] w-[40rem] h-[40rem] rounded-full bg-accent/2 blur-[100px] pointer-events-none z-0" />

      <Container size="lg" padX="lg" className="relative z-10 py-12 md:py-20">
        {/* ================= VISUAL CANVAS HERO SPLIT ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:gap-16 items-center mb-10 lg:mb-24 pb-12 border-b border-stone-200/50">
          {/* Left Side: Modern Structured Pitch & Feature Badges */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 bg-[#FAF9F5] border border-stone-200/60 rounded-full px-4.5 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary shadow-sm">
              <Compass className="w-3.5 h-3.5 text-primary" />
              <span>{brand.displayName} Premium Portal</span>
            </div>

            <h1 className="font-display font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-stone-900 leading-[1.3] tracking-tight">
              {cityLabel ? (
                <>
                  Elevating <br />
                  <span className="text-primary">companionship</span> <br />
                  for {cityLabel} seniors.
                </>
              ) : (
                <>
                  Making <br />
                  <span className="text-primary">companionship</span> <br />
                  meaningful &amp; warm.
                </>
              )}
            </h1>

            <p className="text-stone-600 text-body-md leading-relaxed font-normal max-w-[34rem]">
              {cityLabel
                ? `Connecting families across ${cityLabel} with certified companion caretakers who combine physical support with true, daily emotional partnership.`
                : "Professional companion support shouldn't feel institutional. We match heartfelt caregivers with aging adults to support independence, connection, and peace of mind."}
            </p>

            {/* Quick feature checklist grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mt-2">
              {FEATURES.map((text, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-white border border-stone-200/40 px-4.5 py-3.5 rounded-2xl shadow-sm hover:border-primary/20 transition-colors"
                >
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-body-sm text-stone-700 font-bold">{text}</span>
                </div>
              ))}
            </div>

            {/* Micro Actions (Strictly Contact-Suppress Compliant) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-6 w-full">
              <a
                href="#locations"
                className="inline-flex items-center justify-center gap-2 bg-stone-900 text-stone-50 font-bold uppercase tracking-widest px-10 py-5 rounded-2xl text-[10px] hover:bg-primary hover:shadow-lg hover:translate-y-[-1px] transition-all cursor-pointer shadow-sm duration-300 text-center"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Side: Visual Layered Dashboard Overlay Card */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent blur-3xl rounded-[2.5rem] pointer-events-none" />

            {featuredPost && (
              <div className="relative bg-white rounded-[2.5rem] border border-stone-200/50 p-6 md:p-8 shadow-2xl flex flex-col gap-6 transform hover:translate-y-[-2px] transition-all duration-300">
                {/* Aspect image container */}
                <div className="aspect-[16/10] w-full relative overflow-hidden rounded-[1.75rem] bg-stone-50 border border-stone-100">
                  {featuredPost.heroImage?.sourceUrl ? (
                    <NextImage
                      src={featuredPost.heroImage.sourceUrl}
                      alt={featuredPost.heroImage.altText || featuredPost.title}
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                      className="object-cover transition-transform duration-[1000ms] hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-stone-100 flex items-center justify-center">
                      <Icon name="BookOpen" size="lg" className="text-stone-300" />
                    </div>
                  )}
                  {/* Category Badge overlay */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-stone-950 text-[8px] tracking-[0.25em] font-black px-3.5 py-1.5 rounded-xl uppercase shadow-sm border border-stone-200/20">
                    {featuredPost.kindSlug === "guide" ? "Guide Overview" : "True Story"}
                  </div>
                </div>

                {/* Details layout */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1.5 text-[10px] text-primary font-bold uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Featured Library Insight</span>
                  </div>

                  <Link href={`/${getAlias(featuredPost.kindSlug)}/${featuredPost.slug}`}>
                    <h2 className="font-display font-black text-xl md:text-2xl text-stone-900 leading-snug hover:text-primary cursor-pointer tracking-tight">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  {featuredPost.dek && (
                    <p className="text-stone-600 text-xs font-light leading-relaxed line-clamp-2">
                      {featuredPost.dek}
                    </p>
                  )}
                </div>

                {/* Card footer details */}
                <div className="flex items-center justify-between pt-5 border-t border-stone-100 bg-stone-50/50 p-4 rounded-2xl">
                  <div className="flex items-center gap-2.5">
                    {featuredPost.author?.photo?.sourceUrl ? (
                      <div className="relative w-7 h-7 rounded-full overflow-hidden">
                        <Image
                          src={featuredPost.author.photo.sourceUrl}
                          alt={featuredPost.author.name}
                          fill
                          sizes="28px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center">
                        <User className="w-3 h-3 text-stone-400" />
                      </div>
                    )}
                    <span className="text-xs text-stone-700 font-bold">
                      {featuredPost.author?.name || "Care Specialist"}
                    </span>
                  </div>
                  <span className="text-[9px] text-stone-600 font-extrabold uppercase tracking-widest">
                    {formatDate(featuredPost.date)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ================= COMPANION SERVICES BENTO-LIST ROW ================= */}
        {services.length > 0 && (
          <section className="mb-12 lg:mb-32">
            <div className="flex flex-col items-center text-center gap-2.5 mb-14">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                Companion Support Paths
              </span>
              <h2 className="font-display font-black text-2xl text-stone-900 tracking-tight">
                How we support aging adults
              </h2>
              <div className="w-10 h-1 bg-primary rounded-full mt-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {services.map((s) => (
                <div
                  key={s.databaseId}
                  className="bg-white rounded-[2rem] border border-stone-200/40 p-6 shadow-sm hover:shadow-lg hover:border-primary/20 hover:translate-y-[-2px] transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/15 flex items-center justify-center flex-shrink-0 text-primary">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display font-bold text-sm text-stone-900">{s.title}</h3>
                      {s.summary && (
                        <p className="text-stone-600 text-xs font-light leading-relaxed line-clamp-3 mt-1">
                          {s.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <Link
                    href="/about"
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-primary mt-6 w-fit hover:gap-2 transition-all"
                  >
                    <span>Read more about our {s.title.toLowerCase()}</span>
                    <Icon name="ArrowRight" size="sm" className="shrink-0" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= NEW HOME STATIC SECTION A: THE COMPANION MATCH MATRIX ================= */}
        <section className="mb-12 lg:mb-32 py-8 lg:py-16 border-t border-stone-200/50 bg-[#FAF9F5]/40 rounded-[2.5rem] px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left side strategy pitch */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Our Philosophy</span>
              </span>
              <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-900 leading-tight tracking-tight">
                Building genuine bonds, not just scheduling shifts.
              </h2>
              <p className="text-body-md text-stone-600 leading-relaxed font-normal">
                Companionship isn&apos;t a task—it is a relationship. We focus on intellectual
                stimulation, emotional resonance, and shared histories to connect seniors with
                genuine companions.
              </p>
            </div>

            {/* Right side bento grids */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {PHILOSOPHY_CARDS.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-stone-200/40 p-6 rounded-[2rem] shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-display font-black text-body-sm text-primary mb-4">
                    {card.num}
                  </div>
                  <h3 className="font-display font-bold text-body-lg text-stone-900">
                    {card.title}
                  </h3>
                  <p className="text-body-sm text-stone-600 leading-relaxed font-normal mt-2">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= NEW HOME STATIC SECTION B: HORIZONTAL JOURNEY TIMELINE ================= */}
        <section className="mb-12 lg:mb-32">
          <div className="flex flex-col items-center text-center gap-2.5 mb-14 max-w-[34rem] mx-auto">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
              Daily Cadence
            </span>
            <h2 className="font-display font-black text-lg md:text-2xl lg:text-3xl text-stone-900 tracking-tight">
              A typical day of companion support
            </h2>
            <p className="text-body-sm text-stone-600 leading-relaxed font-normal">
              See how our companion specialists coordinate support from first morning light through
              warm evening transitions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {DAILY_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-stone-200/40 p-8 rounded-[2.25rem] shadow-sm flex flex-col justify-between hover:border-primary transition-all duration-300 relative group h-full"
              >
                <div className="absolute top-4 right-6 font-display font-black text-body-sm text-primary/80 group-hover:text-primary transition-colors">
                  {step.time}
                </div>
                <div className="space-y-4">
                  <span className="text-[9px] text-primary font-black uppercase tracking-wider block">
                    Phase {idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-body-lg text-stone-900">
                    {step.period}
                  </h3>
                  <p className="text-body-sm text-stone-600 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
                <div className="pt-6 border-t border-stone-100/80 mt-6 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-[9px] text-stone-600 font-bold uppercase tracking-wider">
                    Completed Phase
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= NEW HOME STATIC SECTION C: ZERO-LONELINESS VOW BANNER ================= */}
        <section className="mb-12 lg:mb-32 bg-stone-950 text-stone-50 rounded-[2.5rem] p-10 md:p-14 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6">
              <span className="inline-flex items-center gap-1.5 bg-primary/15 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>Our Pledge</span>
              </span>
              <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl lg:text-4xl text-stone-50 leading-tight">
                Our Zero-Loneliness Vow. <br />
                We vet caretakers for character and empathy.
              </h2>
              <p className="text-body-md text-stone-300 leading-relaxed font-normal max-w-[34rem]">
                Skill can be polished, but true warmth is inherent. We perform exhaustive multi-state
                criminal record reviews, behavioral assessments, and character references. Only the
                top 5% of companion applicants are accepted.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center gap-4 shadow-xl">
                <Award className="w-12 h-12 text-primary shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-stone-50">Certified Companions</h3>
                  <span className="text-[10px] text-stone-400 block mt-0.5">
                    Fully Insured &amp; Supervised Locally
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= NEW HOME STUNNING 3-COLUMN COMPANION CARE JOURNAL (BLOG SECTION) ================= */}
        <section id="companion-blog" className="my-12 lg:my-32">
          {/* Header block with title, description, and interactive filters */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 mb-16">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-[2px] bg-primary" />
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">
                  Companion Care Journal
                </span>
              </div>
              <h2 className="font-display font-black text-xl md:text-3xl lg:text-4xl text-stone-950 tracking-tight leading-none mt-1">
                Heartwarming Insights &amp; Care Guides
              </h2>
              <p className="text-stone-600 text-xs font-light max-w-[32rem]">
                Discover storytelling from our local caregivers, daily support strategies, and expert
                handbooks for aging gracefully at home.
              </p>
            </div>
          </div>

          {/* Grid layout containing dynamic cards */}
          {timelinePosts.length > 0 ? (
            <JournalGrid posts={timelinePosts} />
          ) : (
            <div className="bg-white/50 border border-stone-200/50 rounded-[2.5rem] p-12 md:p-16 text-center shadow-sm max-w-full backdrop-blur-sm">
              <Stack direction="column" gap="md" align="center" className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-2xl mb-4">
                  📖
                </div>
                <Heading
                  level={3}
                  size="md"
                  weight="medium"
                  className="text-stone-800 font-bold font-display text-lg"
                >
                  No articles found
                </Heading>
                <Text
                  size="sm"
                  color="muted"
                  className="max-w-[28rem] mx-auto text-stone-600 font-light mt-1"
                >
                  We couldn&apos;t find any stories or guides matching your filters. Try selecting
                  another category or clearing your search.
                </Text>
              </Stack>
            </div>
          )}
        </section>

        {/* ================= INTERACTIVE REGIONAL FINDER GRID ================= */}
        {!location && finderLocations.length > 0 && (
          <LocationFinder locations={finderLocations} />
        )}

        {/* ================= COMPANION FAQ CHUNKS (TABBED INTERACTIVE DECK) ================= */}
        {deckFaqs.length > 0 && <FaqDeck faqs={deckFaqs} />}
      </Container>
    </main>
  );
}
export default SeniorCompanionCareHome;
