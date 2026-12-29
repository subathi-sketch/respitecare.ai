"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, HelpCircle, Locate, MapPin, Search } from "lucide-react";

export type FinderLocation = {
  id: number;
  href: string;
  cityName: string;
  stateName: string;
  streetAddress: string | null;
  postalCode: string | null;
};

/**
 * Client island: search + incremental reveal for the geographic directory.
 */
export function LocationFinder({
  locations,
  pageSize = 6,
}: {
  locations: FinderLocation[];
  pageSize?: number;
}) {
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(pageSize);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q === "") return locations;
    return locations.filter(
      (l) =>
        l.cityName.toLowerCase().includes(q) ||
        l.stateName.toLowerCase().includes(q) ||
        (l.postalCode || "").toLowerCase().includes(q)
    );
  }, [locations, query]);

  const shown = filtered.slice(0, visible);

  return (
    <section id="locations" className="mt-12 lg:mt-32 pt-12 lg:pt-24 border-t border-stone-200/60">
      <div className="flex flex-col items-center text-center gap-4 mb-14 max-w-[36rem] mx-auto">
        <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-primary">
          <Locate className="w-3.5 h-3.5 text-primary" />
          <span>Geographic Map Directory</span>
        </span>
        <h2 className="font-display font-black text-3xl md:text-4xl text-stone-900 leading-tight tracking-tight mt-1">
          Local Respite Coordinates
        </h2>
        <p className="text-stone-600 text-xs font-light leading-relaxed">
          Lookup cities, state abbreviations, or zip codes to coordinate local care coordinators and
          find physical caregiver guides in your neighborhood.
        </p>

        {/* Integrated Search banner */}
        <div className="relative w-full max-w-[24rem] group mt-3">
          <div className="relative flex items-center bg-[#FAF7F2] border border-stone-200/50 rounded-2xl px-4 py-3 group-focus-within:border-primary/50 group-focus-within:bg-white transition-all duration-300 shadow-inner">
            <Search className="w-4 h-4 text-stone-600 mr-2 group-focus-within:text-primary" />
            <input
              type="text"
              placeholder="Enter city or zip code..."
              aria-label="Search locations by city, state or zip code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(pageSize);
              }}
              className="w-full text-xs text-stone-800 placeholder-stone-400 bg-transparent focus:outline-none font-light"
            />
          </div>
        </div>
      </div>

      {/* Placards Grid layout */}
      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
            {shown.map((l) => (
              <div
                key={l.id}
                className="bg-white rounded-[2rem] border border-stone-200/40 p-6 md:p-8 flex flex-col justify-between hover:border-primary hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(var(--brand-color-primary),0.02),transparent_70%)] rounded-bl-full pointer-events-none" />

                <div className="flex flex-col gap-4 relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                      <h3 className="font-display font-bold text-lg text-stone-900 leading-snug tracking-tight">
                        {l.cityName}
                      </h3>
                      <span className="text-[9px] font-black text-primary uppercase tracking-[0.15em] mt-0.5">
                        {l.stateName}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center border border-stone-100 group-hover:bg-primary/5 transition-all duration-300">
                      <MapPin className="w-3.5 h-3.5 text-stone-600 group-hover:text-primary transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-stone-100/60">
                    <p className="text-stone-600 text-xs font-light leading-relaxed">
                      {l.streetAddress}
                    </p>
                    <p className="text-stone-600 text-xs font-light">
                      {l.cityName}, {l.stateName} {l.postalCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end mt-8 pt-4 border-t border-stone-100 relative z-10">
                  <Link
                    href={l.href}
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary hover:gap-2 transition-all"
                  >
                    <span>Resources for {l.cityName}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filtered.length > shown.length && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setVisible((prev) => prev + pageSize)}
                className="inline-flex items-center gap-2 border border-stone-200 px-8 py-4.5 rounded-2xl text-[10px] font-bold uppercase tracking-widest text-stone-700 bg-white shadow-sm hover:border-primary hover:text-primary hover:shadow-md hover:translate-y-[-1px] transition-all cursor-pointer duration-300"
              >
                Show more locations
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white/40 border border-stone-200/50 rounded-[2.5rem] p-12 text-center backdrop-blur-sm shadow-inner max-w-md mx-auto">
          <HelpCircle className="w-10 h-10 text-stone-300 mx-auto mb-4" />
          <span className="text-sm font-bold text-stone-800">No matching locations found</span>
          <p className="text-xs text-stone-600 mt-1">
            Please try searching for another city, state abbreviation, or postal code.
          </p>
        </div>
      )}
    </section>
  );
}
