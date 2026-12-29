import Link from "next/link";
import { Container, Stack, Text, Icon, Image } from "@/components/primitives";
import type { LocationData } from "../types";

export function TwentyFourHomeCareHero({
  data,
  brand,
  location,
  featuredPost,
}: {
  data: LocationData;
  brand: any;
  location?: any;
  featuredPost?: any;
}) {
  if (!data.hero) return null;

  const brandName = brand.displayName.replace(/\.com$/i, "");
  const cityLabel = data.cityLabel;
  const { headline, sub } = data.hero;

  return (
    <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F5F7FA] -z-10 rounded-bl-[10rem] hidden lg:block"></div>
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -z-10"></div>

      <Container size="lg" padX="lg">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start lg:items-center">
          {/* Left Content */}
          <div className="w-full lg:w-3/5 z-10">
            <Stack direction="column" gap="xl" className="max-w-[42rem]">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-100">
                  <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  <Text size="xs" weight="bold" className="uppercase tracking-[0.2em] text-gray-500">
                    {data.hero.kicker}
                  </Text>
                </div>
 
                <h1 className="font-display font-black text-3xl sm:text-5xl lg:text-7xl leading-[0.95] text-gray-900 tracking-tight">
                  {headline}
                </h1>
 
                <p className="text-gray-500 text-xl md:text-2xl leading-relaxed max-w-[42rem]">
                  {sub}
                </p>
              </div>
 
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="#services"
                  className="px-6 py-4 md:px-10 md:py-6 bg-white text-gray-900 border border-gray-200 rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-gray-50 transition-all shadow-sm flex items-center justify-center"
                >
                  {data.hero.buttonStory || "Explore Services"}
                </Link>
                {(location?.phone || brand.contactPhone) && (
                  <Link
                    href={`tel:${(location?.phone || brand.contactPhone).replace(/[^\+0-9]/g, "")}`}
                    className="px-6 py-4 md:px-10 md:py-6 bg-gray-900 text-white rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center"
                  >
                    {data.hero.buttonCall || "Call local team"}
                  </Link>
                )}
              </div>
 
              {/* Trust Metrics */}
              <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
                <div className="flex-1">
                  <Text size="lg" weight="bold" className="text-gray-900">{data.hero.reviewRating || "Dedicated"}</Text>
                  <Text size="xs" weight="bold" className="uppercase tracking-widest text-gray-400 whitespace-nowrap">{data.hero.reviewSubtitle || "Local Support"}</Text>
                </div>
                <div className="w-px h-10 bg-gray-100"></div>
                <div className="flex-1">
                  <Text size="lg" weight="bold" className="text-gray-900">24/7</Text>
                  <Text size="xs" weight="bold" className="uppercase tracking-widest text-gray-400 whitespace-nowrap">Availability</Text>
                </div>
              </div>
            </Stack>
          </div>
 
          {/* Right Visuals - Overlapping Images */}
          <div className="w-full lg:w-2/5 relative mt-12 lg:mt-0 lg:translate-x-12">
            <div className="relative aspect-[4/5] w-full max-w-[28rem] mx-auto lg:ml-auto">
              {/* Main Image */}
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] z-20 border-[12px] border-white">
                {featuredPost?.heroImage?.sourceUrl ? (
                  <Image
                    src={featuredPost.heroImage.sourceUrl}
                    alt=""
                    fill priority className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <Icon name="Image" size="lg" className="text-gray-200" />
                  </div>
                )}
              </div>
 
              {/* Overlapping Floating Element */}
              <div className="absolute -bottom-10 -left-10 lg:-left-20 bg-white p-8 rounded-[2rem] shadow-2xl z-30 hidden sm:block max-w-[280px] border border-gray-50">
                <Stack direction="column" gap="md">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center overflow-hidden">
                        <Icon name="User" size="sm" className="text-primary" />
                      </div>
                    ))}
                  </div>
                  <Text size="sm" weight="bold" className="text-gray-900 leading-snug">
                    {data.hero.reviewTitle || `Join our community of professional caregivers in ${cityLabel}`}
                  </Text>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="Star" size="sm" className="text-primary fill-primary" />)}
                  </div>
                </Stack>
              </div>

              {/* Decorative Background Shape */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full -z-10 blur-3xl"></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
