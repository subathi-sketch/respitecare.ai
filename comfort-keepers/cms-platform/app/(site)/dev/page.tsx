import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { gql } from "@/lib/wp/client";
import { GET_BRAND_BY_DOMAIN } from "@/lib/wp/queries/brand";
import { GET_LOCATIONS_BY_BRAND } from "@/lib/wp/queries/location";
import { BRAND_TEMPLATES } from "@/lib/brands/registry";
import { getBlogPostsForBrand } from "@/lib/wp/blog-loader";
import { DEV_HOST_MAP } from "@/lib/tenant/dev-hosts";

export const metadata: Metadata = {
  title: "Dev index",
  robots: "noindex,nofollow",
};

type BrandLite = {
  databaseId: number;
  domain: string;
  displayName: string;
};

type LocationLite = {
  databaseId: number;
  slug: string;
  city: string;
  brandId: number | null;
};

const PORT = 3000;

/**
 * Convert a production-style brand domain to its dev-friendly hostname.
 *   respitecare.ai → respitecare.localhost
 *   localhost      → localhost
 */
function devHost(brandDomain: string): string {
  const reverse: Record<string, string> = {};
  for (const [from, to] of Object.entries(DEV_HOST_MAP)) {
    reverse[to] = from;
  }
  return reverse[brandDomain] ?? brandDomain;
}

function url(host: string, path = "/"): string {
  return `http://${host}:${PORT}${path}`;
}

async function fetchBrands(): Promise<BrandLite[]> {
  const data = await gql<{ brands: { nodes: any[] } }>(GET_BRAND_BY_DOMAIN, {}, 0);
  return (data.brands.nodes || []).map((n) => ({
    databaseId: n.databaseId,
    domain: n.brandDetails?.domain ?? "",
    displayName: n.brandDetails?.displayName ?? n.title,
  }));
}

async function fetchLocations(): Promise<LocationLite[]> {
  const data = await gql<{ locations: { nodes: any[] } }>(GET_LOCATIONS_BY_BRAND, {}, 0);
  return (data.locations.nodes || []).map((n) => ({
    databaseId: n.databaseId,
    slug: n.slug,
    city: n.locationDetails?.city ?? n.title,
    brandId: n.locationDetails?.brand?.nodes?.[0]?.databaseId ?? null,
  }));
}

export default async function DevIndex() {
  if (process.env.NODE_ENV !== "development") notFound();

  const [brands, locations] = await Promise.all([fetchBrands(), fetchLocations()]);

  // For each brand, fetch a sample post per kind alias (best-effort)
  const samplePostsByBrand: Record<number, Record<string, string>> = {};
  for (const brand of brands) {
    const templates = BRAND_TEMPLATES[brand.domain];
    if (!templates?.kindRoutes) continue;
    const posts = await getBlogPostsForBrand(brand.databaseId);
    const map: Record<string, string> = {};
    for (const [alias, kindSlug] of Object.entries(templates.kindRoutes)) {
      const found = posts.find((p) => p.kindSlug === kindSlug);
      if (found) map[alias] = found.slug;
    }
    samplePostsByBrand[brand.databaseId] = map;
  }

  return (
    <main style={{ padding: "32px", maxWidth: "960px", margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0 }}>cms-platform · dev index</h1>
        <p style={{ color: "#666", marginTop: "8px" }}>
          Click any URL below to see that brand × location × page combination. Dev-only — 404s in production.
        </p>
      </header>

      {brands.length === 0 && (
        <p style={{ color: "#a00" }}>No brand records found in WordPress.</p>
      )}

      {brands.map((brand) => {
        const baseHost = devHost(brand.domain);
        const templates = BRAND_TEMPLATES[brand.domain];
        const kindRoutes = templates?.kindRoutes ?? {};
        const samplePosts = samplePostsByBrand[brand.databaseId] ?? {};
        const brandLocations = locations.filter((l) => l.brandId === brand.databaseId);

        return (
          <section
            key={brand.databaseId}
            style={{
              marginBottom: "32px",
              padding: "20px",
              border: "1px solid #e5e5e5",
              borderRadius: "8px",
              background: "#fafafa",
            }}
          >
            <div style={{ marginBottom: "12px" }}>
              <h2 style={{ fontSize: "20px", fontWeight: 700, margin: 0 }}>
                {brand.displayName}
              </h2>
              <code style={{ color: "#666", fontSize: "13px" }}>
                domain: {brand.domain} · dev host: {baseHost}
              </code>
              {!templates && (
                <p style={{ color: "#c80", fontSize: "13px", marginTop: "4px" }}>
                  ⚠ No template registered in BRAND_TEMPLATES for this domain.
                </p>
              )}
            </div>

            <h3 style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.05em", color: "#666", marginTop: "16px", marginBottom: "8px" }}>
              Apex pages
            </h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              <li>
                <a href={url(baseHost, "/")} style={linkStyle}>
                  {url(baseHost, "/")}
                </a>{" "}
                <span style={metaStyle}>(home)</span>
              </li>
              {templates?.About && (
                <li>
                  <a href={url(baseHost, "/about")} style={linkStyle}>
                    {url(baseHost, "/about")}
                  </a>{" "}
                  <span style={metaStyle}>(about)</span>
                </li>
              )}
              {Object.entries(kindRoutes).map(([alias, kindSlug]) => (
                <li key={alias}>
                  <a href={url(baseHost, `/${alias}`)} style={linkStyle}>
                    {url(baseHost, `/${alias}`)}
                  </a>{" "}
                  <span style={metaStyle}>(list · kind={kindSlug})</span>
                </li>
              ))}
              {Object.entries(samplePosts).map(([alias, slug]) => (
                <li key={alias + "-sample"}>
                  <a href={url(baseHost, `/${alias}/${slug}`)} style={linkStyle}>
                    {url(baseHost, `/${alias}/${slug}`)}
                  </a>{" "}
                  <span style={metaStyle}>(sample {alias.replace(/s$/, "")})</span>
                </li>
              ))}
            </ul>

            {brandLocations.length > 0 && (
              <>
                <h3 style={{ fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.05em", color: "#666", marginTop: "16px", marginBottom: "8px" }}>
                  City subdomains ({brandLocations.length})
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {brandLocations.map((loc) => {
                    const cityHost = `${loc.slug}.${baseHost}`;
                    return (
                      <li key={loc.databaseId}>
                        <a href={url(cityHost, "/")} style={linkStyle}>
                          {url(cityHost, "/")}
                        </a>{" "}
                        <span style={metaStyle}>({loc.city})</span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </section>
        );
      })}
    </main>
  );
}

const linkStyle: React.CSSProperties = {
  color: "#0070f3",
  textDecoration: "underline",
  fontFamily: "ui-monospace, SFMono-Regular, monospace",
  fontSize: "13px",
};
const metaStyle: React.CSSProperties = { color: "#666", fontSize: "12px" };
