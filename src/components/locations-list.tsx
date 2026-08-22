"use client";

import { LOCATIONS } from "@/lib/locations-data";
import { useLocation } from "@/lib/location-context";
import { MapPin, Clock, Phone, Sparkles } from "lucide-react";

export default function LocationsList() {
  const { activeLocation, setActiveLocationSlug } = useLocation();

  return (
    <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
      {LOCATIONS.map((loc) => {
        const isActive = loc.slug === activeLocation.slug;
        const isComingSoon = loc.isComingSoon;

        return (
          <div
            key={loc.slug}
            className={`relative flex flex-col justify-between bg-surface-2 p-6 transition-all ${
              isActive ? "ring-1 ring-tomato" : ""
            }`}
          >
            <div>
              {/* Header: Title + Badge with consistent height */}
              <div className="flex min-h-[32px] items-center justify-between gap-2 border-b border-line/60 pb-3">
                <h2 className="font-display text-lg font-semibold tracking-tight text-cream whitespace-nowrap">
                  {loc.name}
                </h2>
                {loc.badge ? (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider ${
                      isComingSoon
                        ? "border border-gold/40 bg-gold/10 text-gold font-medium"
                        : "border border-tomato/40 bg-tomato/10 text-tomato-2 font-bold"
                    }`}
                  >
                    {isComingSoon && <Sparkles size={10} />}
                    {loc.badge}
                  </span>
                ) : (
                  <span className="h-5" aria-hidden />
                )}
              </div>

              {/* Details with locked baselines */}
              <div className="mt-4 space-y-3 text-sm text-steel">
                <p className="flex items-start gap-2 min-h-[40px] leading-snug">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{loc.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="shrink-0 text-gold" />
                  <span className="font-mono text-xs">{loc.phone}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.05em] text-cream/90">
                  <Clock size={16} className="shrink-0 text-gold" />
                  <span>{loc.hours}</span>
                </p>
              </div>
            </div>

            {/* Bottom Action Button */}
            <div className="mt-6 pt-2">
              {isComingSoon ? (
                <div className="w-full border border-dashed border-gold/40 bg-gold/5 py-2.5 text-center font-mono text-xs font-semibold uppercase tracking-[0.1em] text-gold">
                  Opening Soon
                </div>
              ) : (
                <button
                  type="button"
                  disabled={isActive}
                  onClick={() => setActiveLocationSlug(loc.slug)}
                  className={`w-full border px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                    isActive
                      ? "cursor-default border-tomato bg-tomato text-[#160a05]"
                      : "border-line text-steel hover:border-tomato hover:text-tomato-2"
                  }`}
                >
                  {isActive ? "Selected Branch" : "Set as My Branch"}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
