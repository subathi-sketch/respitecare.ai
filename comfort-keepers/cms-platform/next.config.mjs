const BRANDS = [
  "comfortcare", "veteranshomecare", "trustedmemorycare", "sensimemphiscare", 
  "24homecarenearme", "eldercareservicesnearme", "seniorcompanioncarenearme", 
  "trustedseniorcarenearme", "trustedcomfortcare", "respitecare"
];

const LOCATIONS = [
  "ohio", "dunkirk", "winchester", "cumberland", "sterling", "herndon", 
  "alexandria", "fairfax", "virginiabeach", "greensboro", "lexington", 
  "snyder", "abilene", "memphis", "cary", "seattle"
];

// Brands that have no city subdomains — only the bare host is served.
const FLAT_BRANDS = ["forms.wigoh"];

const devOrigins = [];
for (const b of BRANDS) {
  devOrigins.push(`${b}.localhost`);
  for (const l of LOCATIONS) {
    devOrigins.push(`${l}.${b}.localhost`);
  }
}
for (const b of FLAT_BRANDS) {
  devOrigins.push(`${b}.localhost`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: devOrigins,
  images: {
    // Photos shipped through /_next/image are brand assets under /assets and
    // WordPress uploads. Keep WebP (the default) rather than AVIF: AVIF is
    // ~30% smaller but encodes several times slower, and that encode happens on
    // the LCP request itself on a cold instance.
    formats: ["image/webp"],
    // Finer mobile widths: the old ladder jumped 640 → 750 → 828 → 1080, so a
    // 390pt-wide phone either under- or over-fetched by ~30%.
    deviceSizes: [360, 420, 640, 750, 828, 1024, 1080, 1200, 1440, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Optimized derivatives never change for a given (url, width, quality), so
    // let them live in the CDN/browser cache instead of being re-encoded every
    // hour.
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.blog.aimarketingtechnology.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "blog.aimarketingtechnology.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "respitecare-ai(?:-[a-z0-9-]+)?\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Brand imagery in public/. Filenames are stable, not content-hashed,
        // so this is a month rather than immutable: replacing an image picks up
        // within the stale-while-revalidate window on the next visit.
        source: "/:dir(assets|images)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
