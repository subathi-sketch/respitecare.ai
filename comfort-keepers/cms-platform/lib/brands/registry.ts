import type { ComponentType } from "react";
import type { Brand } from "@/lib/tenant/resolve-brand";
import type { Location } from "@/lib/wp/location-loader";
import type { BlogPostSummary, BlogPostFull, TopicRef } from "@/lib/wp/blog-loader";
import { KIND_ROUTES } from "./routes";

/**
 * Brand templates: per-brand React components that render specific page kinds.
 *
 * Adding a new brand:
 * 1. Add a Brand record in WP with the new domain.
 * 2. Create components/brands/<brand-key>/home.tsx (and about.tsx, etc.).
 * 3. Register in BRAND_TEMPLATES below, keyed by domain.
 *
 * Per-brand blog templates (BlogList, BlogPost) are optional. If a brand
 * doesn't override them, the generic templates in components/blog/* are used.
 *
 * kindRoutes maps URL aliases to post_kind taxonomy slugs in WordPress.
 * Example: { stories: "story" } means /stories/ lists posts tagged story,
 * and /stories/[slug] renders a single story.
 */

export type BrandTemplateProps = { brand: Brand; location: Location | null };

export type BlogListProps = {
  brand: Brand;
  location: Location | null;
  kindAlias: string;
  kindSlug: string;
  posts: BlogPostSummary[];
  fallbackPosts?: BlogPostSummary[];
  /** All topics with at least one post on this brand — drives the filter UI. */
  availableTopics: TopicRef[];
  /** Slug of the topic currently filtering the list, or null when unfiltered. */
  activeTopicSlug: string | null;
};

export type BlogPostProps = {
  brand: Brand;
  location: Location | null;
  kindAlias: string;
  kindSlug: string;
  post: BlogPostFull;
  related: BlogPostSummary[];
};

export type BrandTemplates = {
  Home: ComponentType<BrandTemplateProps>;
  About?: ComponentType<BrandTemplateProps>;
  Contact?: ComponentType<BrandTemplateProps>;
  Privacy?: ComponentType<BrandTemplateProps>;
  Terms?: ComponentType<BrandTemplateProps>;
  BlogList?: ComponentType<BlogListProps>;
  BlogPost?: ComponentType<BlogPostProps>;
  Location?: ComponentType<BrandTemplateProps>;
  Locations?: Record<string, ComponentType<BrandTemplateProps>>;
  /** URL alias → post_kind taxonomy slug. Empty/missing = brand has no blog. */
  kindRoutes?: Record<string, string>;
};

import { LocalhostHome } from "@/components/brands/localhost/home";
import { LocalhostAbout } from "@/components/brands/localhost/about";
import { RespiteCareHome } from "@/components/brands/respitecare/home";
import { RespiteCareAbout } from "@/components/brands/respitecare/about";
import { RespiteCareBlogList, RespiteCareBlogPost } from "@/components/brands/respitecare/blog";
import { TrustedMemoryCareBlogList, TrustedMemoryCareBlogPost } from "@/components/brands/trustedmemorycare/blog";
import { RespiteCareLocation } from "@/components/brands/respitecare/location";
import { TrustedHome } from "@/components/brands/trusted/home";
import { TrustedAbout } from "@/components/brands/trusted/about";

import { ComfortCareHome } from "@/components/brands/comfortcare/home";
import { ComfortCareAbout } from "@/components/brands/comfortcare/about";
import { ComfortCareLocation } from "@/components/brands/comfortcare/location";
import {
  ComfortCareBlogList,
  ComfortCareBlogPost,
} from "@/components/brands/comfortcare/blog";

import { VeteransHomeCareHome } from "@/components/brands/veteranshomecare/home";
import { VeteransHomeCareAbout } from "@/components/brands/veteranshomecare/about";
import {
  VeteransHomeCareBlogList,
  VeteransHomeCareBlogPost,
} from "@/components/brands/veteranshomecare/blog";

import { TrustedMemoryCareHome } from "@/components/brands/trustedmemorycare/home";
import { TrustedMemoryCareAbout } from "@/components/brands/trustedmemorycare/about";

import { SensiMemphisCareHome } from "@/components/brands/sensimemphiscare/home";
import { SensiMemphisCareAbout } from "@/components/brands/sensimemphiscare/about";

import { TwentyFourHomeCareHome } from "@/components/brands/24homecarenearme/home";
import { TwentyFourHomeCareAbout } from "@/components/brands/24homecarenearme/about";
import { TwentyFourHomeCareBlogList, TwentyFourHomeCareBlogPost } from "@/components/brands/24homecarenearme/blog";
import { TwentyFourHomeCareLocation } from "@/components/brands/24homecarenearme/location";

import { ElderCareServicesHome } from "@/components/brands/eldercareservicesnearme/home";
import { ElderCareServicesAbout } from "@/components/brands/eldercareservicesnearme/about";
import { ElderCareServicesBlogList, ElderCareServicesBlogPost } from "@/components/brands/eldercareservicesnearme/blog";
import { ElderCareServicesLocation } from "@/components/brands/eldercareservicesnearme/location";

import { SeniorCompanionCareHome } from "@/components/brands/seniorcompanioncarenearme/home";
import { SeniorCompanionCareAbout } from "@/components/brands/seniorcompanioncarenearme/about";
import { SeniorCompanionCareBlogList, SeniorCompanionCareBlogPost } from "@/components/brands/seniorcompanioncarenearme/blog";
import { SeniorCompanionCareLocation } from "@/components/brands/seniorcompanioncarenearme/location";

import { TrustedSeniorCareHome } from "@/components/brands/trustedseniorcarenearme/home";
import { TrustedSeniorCareAbout } from "@/components/brands/trustedseniorcarenearme/about";
import { TrustedSeniorCareBlogList, TrustedSeniorCareBlogPost } from "@/components/brands/trustedseniorcarenearme/blog";
import { TrustedSeniorCareLocation } from "@/components/brands/trustedseniorcarenearme/location";

import { VeteransHomeCareLocation } from "@/components/brands/veteranshomecare/location";

import { TrustedMemoryCareLocation } from "@/components/brands/trustedmemorycare/location";

import { SensiMemphisCareOhioLocation } from '@/components/brands/sensimemphiscare/locations/ohio';
import { SensiMemphisCareDunkirkLocation } from '@/components/brands/sensimemphiscare/locations/dunkirk';
import { SensiMemphisCareWinchesterLocation } from '@/components/brands/sensimemphiscare/locations/winchester';
import { SensiMemphisCareCumberlandLocation } from '@/components/brands/sensimemphiscare/locations/cumberland';
import { SensiMemphisCareSterlingLocation } from '@/components/brands/sensimemphiscare/locations/sterling';
import { SensiMemphisCareHerndonLocation } from '@/components/brands/sensimemphiscare/locations/herndon';
import { SensiMemphisCareAlexandriaLocation } from '@/components/brands/sensimemphiscare/locations/alexandria';
import { SensiMemphisCareFairfaxLocation } from '@/components/brands/sensimemphiscare/locations/fairfax';
import { SensiMemphisCareVirginiabeachLocation } from '@/components/brands/sensimemphiscare/locations/virginiabeach';
import { SensiMemphisCareGreensboroLocation } from '@/components/brands/sensimemphiscare/locations/greensboro';
import { SensiMemphisCareLexingtonLocation } from '@/components/brands/sensimemphiscare/locations/lexington';
import { SensiMemphisCareSnyderLocation } from '@/components/brands/sensimemphiscare/locations/snyder';
import { SensiMemphisCareOhioLocation as SensiMemphisCareOhioLocation2 } from '@/components/brands/sensimemphiscare/locations/ohio'; // placeholder placeholder
import { SensiMemphisCareAbileneLocation } from '@/components/brands/sensimemphiscare/locations/abilene';
import { SensiMemphisCareMemphisLocation } from '@/components/brands/sensimemphiscare/locations/memphis';
import { SensiMemphisCareCaryLocation } from '@/components/brands/sensimemphiscare/locations/cary';
import { SensiMemphisCareSeattleLocation } from '@/components/brands/sensimemphiscare/locations/seattle';







import { TrustedOhioLocation } from '@/components/brands/trusted/locations/ohio';
import { TrustedDunkirkLocation } from '@/components/brands/trusted/locations/dunkirk';
import { TrustedWinchesterLocation } from '@/components/brands/trusted/locations/winchester';
import { TrustedCumberlandLocation } from '@/components/brands/trusted/locations/cumberland';
import { TrustedSterlingLocation } from '@/components/brands/trusted/locations/sterling';
import { TrustedHerndonLocation } from '@/components/brands/trusted/locations/herndon';
import { TrustedAlexandriaLocation } from '@/components/brands/trusted/locations/alexandria';
import { TrustedFairfaxLocation } from '@/components/brands/trusted/locations/fairfax';
import { TrustedVirginiabeachLocation } from '@/components/brands/trusted/locations/virginiabeach';
import { TrustedGreensboroLocation } from '@/components/brands/trusted/locations/greensboro';
import { TrustedLexingtonLocation } from '@/components/brands/trusted/locations/lexington';
import { TrustedSnyderLocation } from '@/components/brands/trusted/locations/snyder';
import { TrustedAbileneLocation } from '@/components/brands/trusted/locations/abilene';
import { TrustedMemphisLocation } from '@/components/brands/trusted/locations/memphis';
import { TrustedCaryLocation } from '@/components/brands/trusted/locations/cary';
import { TrustedSeattleLocation } from '@/components/brands/trusted/locations/seattle';


const trustedTemplates: BrandTemplates = {
  Home: TrustedHome,
  About: TrustedAbout,
  Locations: {
    ohio: TrustedOhioLocation,
    dunkirk: TrustedDunkirkLocation,
    winchester: TrustedWinchesterLocation,
    cumberland: TrustedCumberlandLocation,
    sterling: TrustedSterlingLocation,
    herndon: TrustedHerndonLocation,
    alexandria: TrustedAlexandriaLocation,
    fairfax: TrustedFairfaxLocation,
    virginiabeach: TrustedVirginiabeachLocation,
    greensboro: TrustedGreensboroLocation,
    lexington: TrustedLexingtonLocation,
    snyder: TrustedSnyderLocation,
    abilene: TrustedAbileneLocation,
    memphis: TrustedMemphisLocation,
    cary: TrustedCaryLocation,
    seattle: TrustedSeattleLocation,
  },
  kindRoutes: {
    articles: "story",
  },
};

export const BRAND_TEMPLATES: Record<string, BrandTemplates> = {
  localhost: {
    Home: LocalhostHome,
    About: LocalhostAbout,
    kindRoutes: {
      stories: "story",
      guides: "guide",
    },
  },
  "respitecare.ai": {
    Home: RespiteCareHome,
    About: RespiteCareAbout,
    BlogList: RespiteCareBlogList,
    BlogPost: RespiteCareBlogPost,
    Location: RespiteCareLocation,
    kindRoutes: {
      caregivers: "story",
      handbooks: "guide",
    },
  },
  "trustedcomfortcare.com": trustedTemplates,
  "trustedhomecare.us": trustedTemplates,
  "trustedrespitecare.com": trustedTemplates,

  "comfortcare.ai": {
    Home: ComfortCareHome,
    About: ComfortCareAbout,
    BlogList: ComfortCareBlogList,
    BlogPost: ComfortCareBlogPost,
    Location: ComfortCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide" },
  },
  "veteranscareservices.com": {
    Home: VeteransHomeCareHome,
    About: VeteransHomeCareAbout,
    BlogList: VeteransHomeCareBlogList,
    BlogPost: VeteransHomeCareBlogPost,
    Location: VeteransHomeCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide", guides: "guide" },
  },
  "veteranshomecare.ai": {
    Home: VeteransHomeCareHome,
    About: VeteransHomeCareAbout,
    BlogList: VeteransHomeCareBlogList,
    BlogPost: VeteransHomeCareBlogPost,
    Location: VeteransHomeCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide", guides: "guide" },
  },
  "trustedmemorycare.com": {
    Home: TrustedMemoryCareHome,
    About: TrustedMemoryCareAbout,
    BlogList: TrustedMemoryCareBlogList,
    BlogPost: TrustedMemoryCareBlogPost,
    Location: TrustedMemoryCareLocation,
    kindRoutes: { handbooks: "guide", stories: "story" },
  },
  "sensimemphiscare.com": {
    Home: SensiMemphisCareHome,
    About: SensiMemphisCareAbout,
    Locations: {
      ohio: SensiMemphisCareOhioLocation,
      dunkirk: SensiMemphisCareDunkirkLocation,
      winchester: SensiMemphisCareWinchesterLocation,
      cumberland: SensiMemphisCareCumberlandLocation,
      sterling: SensiMemphisCareSterlingLocation,
      herndon: SensiMemphisCareHerndonLocation,
      alexandria: SensiMemphisCareAlexandriaLocation,
      fairfax: SensiMemphisCareFairfaxLocation,
      virginiabeach: SensiMemphisCareVirginiabeachLocation,
      greensboro: SensiMemphisCareGreensboroLocation,
      lexington: SensiMemphisCareLexingtonLocation,
      snyder: SensiMemphisCareSnyderLocation,
      abilene: SensiMemphisCareAbileneLocation,
      memphis: SensiMemphisCareMemphisLocation,
      cary: SensiMemphisCareCaryLocation,
      seattle: SensiMemphisCareSeattleLocation,
    },
    kindRoutes: { news: "story", resources: "guide" },
  },
  "24homecarenearme.com": {
    Home: TwentyFourHomeCareHome,
    About: TwentyFourHomeCareAbout,
    BlogList: TwentyFourHomeCareBlogList,
    BlogPost: TwentyFourHomeCareBlogPost,
    Location: TwentyFourHomeCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide" },
  },
  "eldercareservicesnearme.com": {
    Home: ElderCareServicesHome,
    About: ElderCareServicesAbout,
    BlogList: ElderCareServicesBlogList,
    BlogPost: ElderCareServicesBlogPost,
    Location: ElderCareServicesLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide" },
  },
  "seniorcompanioncarenearme.com": {
    Home: SeniorCompanionCareHome,
    About: SeniorCompanionCareAbout,
    BlogList: SeniorCompanionCareBlogList,
    BlogPost: SeniorCompanionCareBlogPost,
    Location: SeniorCompanionCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide", stories: "story", guides: "guide" },
  },
  "trustedseniorcarenearme.com": {
    Home: TrustedSeniorCareHome,
    About: TrustedSeniorCareAbout,
    BlogList: TrustedSeniorCareBlogList,
    BlogPost: TrustedSeniorCareBlogPost,
    Location: TrustedSeniorCareLocation,
    kindRoutes: { caregivers: "story", handbooks: "guide", stories: "story", guides: "guide" },
  },
};

export function templatesForBrand(brand: Brand): BrandTemplates | null {
  return BRAND_TEMPLATES[brand.domain] ?? null;
}

// Kind routes have a single source of truth in lib/brands/routes.ts (the module
// client components may import without pulling in every brand's templates).
for (const [domain, templates] of Object.entries(BRAND_TEMPLATES)) {
  const routes = KIND_ROUTES[domain];
  if (routes) templates.kindRoutes = routes;
}

/**
 * Given a brand and the first URL segment, return the post_kind slug if it
 * matches a registered alias for that brand. Otherwise null.
 *
 * Re-exported from lib/brands/routes.ts so both share one implementation.
 */
export { kindRoutesForBrand, resolveKindAlias } from "./routes";
