"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, Locate, MapPin, Search } from "lucide-react";

export type FinderLocation = {
  id: number;
  href: string;
  cityName: string;
  stateName: string;
  streetAddress: string | null;
  postalCode: string | null;
};

/**
 * Client island: the regional finder needs JS for its search filter.
 */
export function LocationFinder({ locations }: { locations: FinderLocation[] }) {
  const [query, setQuery] = useState("");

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

  return (
    <section id="locations" className="mt-12 lg:mt-32 pt-12 lg:pt-24 border-t border-stone-200/60">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        {/* Left search dashboard */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col items-start gap-4">
          <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-primary">
            <Locate className="w-3.5 h-3.5 text-primary" />
            <span>Locations Finder</span>
          </span>

          <h2 className="font-display font-black text-lg md:text-2xl lg:text-3xl text-stone-900 leading-tight tracking-tight mt-1">
            Companion Care hubs near you
          </h2>

          <p className="text-stone-600 text-xs font-light leading-relaxed">
            Enter your city, state or zip code to browse active localized resources and dedicated
            support portals.
          </p>

          <div className="relative w-full group mt-2">
            <div className="relative flex items-center bg-stone-100 border border-stone-200/50 rounded-2xl px-4 py-3 group-focus-within:border-primary/50 group-focus-within:bg-white transition-all duration-300 shadow-inner">
              <Search className="w-4 h-4 text-stone-600 mr-2 group-focus-within:text-primary" />
              <input
                type="text"
                placeholder="Enter city or zip code..."
                aria-label="Search locations by city, state or zip code"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full text-xs text-stone-800 placeholder-stone-400 bg-transparent focus:outline-none font-light"
              />
            </div>
          </div>
        </div>

        {/* Right hubs layout */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {filtered.map((l) => (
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
                        <MapPin className="w-3.5 h-3.5 text-stone-400 group-hover:text-primary transition-colors" />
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

                  <div className="flex items-center justify-between mt-8 pt-4 border-t border-stone-100 relative z-10">
                    <div className="flex items-center gap-1.5 text-stone-600 text-[10px] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      <span>Active Hub</span>
                    </div>

                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary hover:gap-2 transition-all"
                    >
                      <span>Browse local resources</span>
                      <ArrowRight className="size-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/40 border border-stone-200/50 rounded-3xl p-12 text-center backdrop-blur-sm shadow-inner">
              <HelpCircle className="w-10 h-10 text-stone-300 mx-auto mb-4" />
              <span className="text-sm font-bold text-stone-800">No matching locations found</span>
              <p className="text-xs text-stone-600 mt-1">
                Please try searching for another city, state abbreviation, or postal code.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
