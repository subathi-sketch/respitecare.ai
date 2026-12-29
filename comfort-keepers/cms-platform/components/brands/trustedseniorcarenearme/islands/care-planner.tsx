"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Heart,
  Sparkles,
  User,
} from "lucide-react";

type CareTier = "companion" | "personal" | "specialized";

const TIERS: {
  id: CareTier;
  title: string;
  desc: string;
  hours: string;
  icon: ReactNode;
}[] = [
  {
    id: "companion",
    title: "Companion Care Plan",
    desc: "Social engagement, meal prep, and lightweight household coordination.",
    hours: "10-20 Hours / Week",
    icon: <User className="w-5 h-5" />,
  },
  {
    id: "personal",
    title: "Personal Care Plan",
    desc: "Hygiene assistance, daily routines, and dynamic medication tracking.",
    hours: "20-40 Hours / Week",
    icon: <Heart className="w-5 h-5" />,
  },
  {
    id: "specialized",
    title: "Specialized 24/7 Support",
    desc: "Continuous round-the-clock memory care and post-hospital recovery safety.",
    hours: "Continuous Oversight",
    icon: <Sparkles className="w-5 h-5" />,
  },
];

const OUTPUT: Record<CareTier, { title: string; body: string }> = {
  companion: {
    title: "Friendly Companionship",
    body: "Perfect for seniors seeking conversational friendship, transport to local centers, meal prep, and standard safety accompaniment.",
  },
  personal: {
    title: "Dignified Living Assistance",
    body: "Perfect for seniors who require dignified assistance with dressing, personal hygiene, custom medication routines, and physical mobility support.",
  },
  specialized: {
    title: "Total Around-the-Clock Safety",
    body: "Comprehensive support for advanced cognitive changes, fall risks, stroke recovery, and continuous peaceful supervision in the home.",
  },
};

/**
 * Client island: the care-plan configuration picker is the only interactive
 * part of this section.
 */
export function CarePlanner() {
  const [selectedCareTier, setSelectedCareTier] = useState<CareTier>("companion");
  const output = OUTPUT[selectedCareTier];

  return (
    <section className="my-12 lg:my-32 bg-stone-50/50 border border-stone-200/50 rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden">
      {/* Glassmorphic decorative grid bubbles */}
      <div className="absolute -left-12 -top-12 w-40 h-40 bg-primary/3 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -right-12 -bottom-12 w-40 h-40 bg-accent/3 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center gap-4 mb-14 max-w-[36rem] mx-auto">
        <span className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-primary">
          <Calendar className="w-3.5 h-3.5" />
          <span>Interactive Care Planner</span>
        </span>
        <h2 className="font-display font-black text-3xl text-stone-900 leading-tight tracking-tight mt-1">
          Choose your support configuration.
        </h2>
        <p className="text-stone-600 text-xs font-light leading-relaxed">
          Every home requires a distinct care rhythm. Use our interactive configurations to explore
          which support plan matches your family care needs.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        {/* Interactive Picker Left Deck */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {TIERS.map((tier) => {
            const isSelected = selectedCareTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedCareTier(tier.id)}
                aria-pressed={isSelected}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-5 relative overflow-hidden group text-left w-full ${
                  isSelected
                    ? "bg-white border-primary shadow-md ring-1 ring-primary/5"
                    : "bg-white/40 border-stone-200/40 hover:bg-white hover:border-stone-300"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                    isSelected
                      ? "bg-primary text-primary-fg animate-pulse"
                      : "bg-stone-100 text-stone-600 group-hover:bg-primary/5 group-hover:text-primary"
                  }`}
                >
                  {tier.icon}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-stone-900 text-body-md">
                      {tier.title}
                    </span>
                    <span
                      className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-primary/10 text-primary"
                          : "bg-stone-100 text-stone-600"
                      }`}
                    >
                      {tier.hours}
                    </span>
                  </div>
                  <p className="text-stone-600 text-body-sm font-normal leading-relaxed mt-1">
                    {tier.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Premium Glassmorphic Summary Output Card */}
        <div className="lg:col-span-5 bg-stone-900 text-stone-50 p-8 rounded-[2rem] shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />

          <div className="space-y-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <Bookmark className="w-5 h-5 text-primary" />
              <span className="font-display font-black text-xs uppercase tracking-widest text-stone-200">
                Configuration Output
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-black text-2xl text-stone-100 leading-tight">
                {output.title}
              </h3>

              <p className="text-stone-300 text-body-sm font-normal leading-relaxed">
                {output.body}
              </p>
            </div>

            <div className="space-y-2.5 pt-4">
              <span className="text-[9px] text-stone-400 font-extrabold uppercase tracking-widest block">
                Standard Plan Benefits
              </span>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-stone-200 font-bold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Dedicated Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Regular Safety Audits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Flexible Scheduling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Family Portal Logins</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/10">
            <Link
              href="/about"
              prefetch={false}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-fg font-bold uppercase tracking-widest px-6 py-4 rounded-xl text-[10px] hover:opacity-95 shadow-md shadow-primary/10 transition-all cursor-pointer text-center"
            >
              <span>Request coordinator call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
