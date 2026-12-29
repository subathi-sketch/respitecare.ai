export interface LocationData {
  cityLabel: string;
  hero: {
    kicker: string;
    headline: string;
    sub: string;
    image: string;
    buttonStory: string;
    buttonCall: string;
    reviewRating?: string;
    reviewTitle?: string;
    reviewSubtitle?: string;
  };
  localStory?: {
    kicker: string;
    title: string;
    description: string;
    image: string;
    buttonText: string;
  };
  companionship?: {
    kicker: string;
    title: string;
    description: string;
    items: string[];
  };
  personal?: {
    kicker: string;
    title: string;
    description: string;
    items: string[];
  };
  choose?: {
    quote?: string;
    title: string;
    description: string;
  };
  honor?: {
    kicker: string;
    title: string;
    description: string;
    items: string[];
  };
  services?: {
    kicker: string;
    title: string;
    description?: string;
    calloutTitle?: string;
    calloutDesc?: string;
    calloutButtonText?: string;
  };
  testimonials?: {
    kicker: string;
    title?: string;
    emptyText?: string;
    voice2Quote?: string;
    voice2Author?: string;
    voice2Role?: string;
  };
  contact: {
    kicker: string;
    headline: string;
    description: string;
    phoneLabel: string;
    emailLabel?: string;
    addressLabel?: string;
    directionsLabel?: string;
    hoursLabel?: string;
    messageLabel?: string;
    messageDesc?: string;
  };
  cityAdvantage?: {
    kicker: string;
    title: string;
    description?: string;
    items: Array<{ title: string; desc: string; icon: string }>;
  };
  insights: {
    kicker: string;
    title: string;
    emptyText: string;
    linkText?: string;
    linkHref?: string;
    readMoreText?: string;
  };
  faq: {
    kicker?: string;
    title: string;
    headline?: string;
    description?: string;
    calloutTitle?: string;
    calloutDesc?: string;
  };
  pillars?: {
    kicker: string;
    title: string;
    description: string;
    items: Array<{ num: string; title: string; desc: string }>;
  };
  packages?: {
    kicker: string;
    title: string;
    description: string;
    tiers: Array<{ title: string; hours: string; desc: string; items: string[] }>;
  };
  promise?: {
    kicker: string;
    title: string;
    description: string;
    percentage: string;
    percentageLabel: string;
    percentageSub: string;
    items: Array<{ title: string; desc: string; icon: string }>;
  };
  matrix?: {
    kicker: string;
    title: string;
    description: string;
    items: Array<{ num: string; title: string; desc: string }>;
  };
  timeline?: {
    kicker: string;
    title: string;
    description: string;
    steps: Array<{ title: string; hours: string; desc?: string; items: string[] }>;
    calloutText?: string;
    calloutButtonText?: string;
  };
  pledge?: {
    kicker: string;
    title: string;
    description: string;
    items: Array<{ title: string; desc: string }>;
  };
  cta?: {
    headline: string;
    buttonText: string;
    buttonHref: string;
  };
  signs?: {
    kicker: string;
    title: string;
    description: string;
    items: Array<{ num: string; title: string; desc: string }>;
    calloutText: string;
    calloutButtonText: string;
  };
  stats?: {
    kicker: string;
    title: string;
    items: Array<{ icon: string; title: string; desc: string }>;
  };
}