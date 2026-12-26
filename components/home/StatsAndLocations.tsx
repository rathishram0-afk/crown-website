"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DEMO_SERVICES } from "@/lib/data/demo-data";
import { CONFIRMED_LOCATIONS, LOCATION_FILTER_AREAS } from "@/lib/data/locations";
import { getLocationDisplay } from "@/lib/utils/locationDisplay";

const STATS = [
  { v: "18", l: "Prime Sites Across Chennai" },
  { v: "All", l: "Advertising Services" },
  { v: "25+", l: "Years of Experience" },
  { v: "24/7", l: "Brand Visibility" },
];

/** Phones show this many site cards until "Show all" is tapped. */
const MOBILE_SITES = 6;

const AREAS = ["All", ...LOCATION_FILTER_AREAS.filter((a) => a !== "All Locations")];

export function StatsAndLocations() {
  const [area, setArea] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const featuredServices = DEMO_SERVICES.slice(0, 4);
  const filteredSites = CONFIRMED_LOCATIONS.filter(
    (loc) => area === "All" || loc.filterArea === area
  );

  return (
    <div>
      {/* Glossy Stats Strip */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 -mt-10 relative z-10">
        <div className="home-stats-strip glass-card rounded-2xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((st) => (
            <div key={st.l} className="home-stat-item flex flex-col gap-1 text-center sm:text-left">
              <span className="font-display font-bold text-3xl sm:text-4xl text-[#541C2D]">
                {st.v}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#6E4E56]">
                {st.l}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Outdoor Advertising Solutions (4-Column Glossy Cards) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-20 pb-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A5C2E]">
            Our Services
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#241A1E]">
            Explore Our Advertising Services
          </h2>
          <p className="text-sm sm:text-base text-[#6E4E56]">
            A complete range of outdoor branding and advertising services to
            amplify your brand across Chennai.
          </p>
        </div>

        <div className="home-srv-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredServices.map((srv) => (
            <Link
              key={srv.id}
              href={`/services/${srv.slug}`}
              className="home-srv-card glass-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 transition-all duration-200 group"
            >
              <div className="relative h-44 w-full bg-[#281018]">
                <Image
                  src={srv.main_image}
                  alt={`${srv.title} example`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <span className="font-display font-bold text-base text-[#241A1E]">
                  {srv.title}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#541C2D] text-white flex items-center justify-center shrink-0 group-hover:bg-[#B9955B] group-hover:text-[#241A1E] transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 glossy-gold-btn px-7 py-3 rounded-full font-bold text-sm"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Find a hoarding near you */}
      <section
        id="sites"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 flex flex-col gap-8"
      >
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A5C2E]">
              Chennai Inventory
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#241A1E] mt-1">
              Find a hoarding{" "}
              <span className="font-serif-accent italic font-normal text-[#541C2D]">
                near you.
              </span>
            </h2>
          </div>
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#541C2D] hover:text-[#7A5C2E] transition-colors"
          >
            Open interactive map
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Area Filter Pills */}
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {AREAS.map((a) => {
            const active = a === area;
            return (
              <button
                key={a}
                type="button"
                onClick={() => setArea(a)}
                className={`shrink-0 whitespace-nowrap text-sm font-bold px-5 py-2.5 min-h-[38px] rounded-full border cursor-pointer transition-colors ${
                  active
                    ? "bg-[#541C2D] text-white border-[#541C2D]"
                    : "bg-white/70 text-[#241A1E] border-[#B9955B]/35 hover:border-[#541C2D]"
                }`}
              >
                {a}
              </button>
            );
          })}
        </div>

        {/* Location Cards */}
        <div className="home-loc-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSites.map((s, i) => (
            <Link
              key={s.id}
              href={`/locations/${s.slug}`}
              className={`home-loc-card glass-card rounded-2xl overflow-hidden flex-col ${
                i >= MOBILE_SITES && !showAll ? "hidden md:flex" : "flex"
              } hover:-translate-y-1.5 transition-all duration-200 group`}
            >
              <div className="relative h-48 w-full bg-[#281018]">
                <Image
                  src={s.photos[0] || "/images/placeholders/hoarding.svg"}
                  alt={`${getLocationDisplay(s).title} hoarding`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex flex-col gap-2">
                <div className="flex justify-between items-center gap-2">
                  <span className="font-display font-bold text-lg text-[#241A1E]">
                    {getLocationDisplay(s).title}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full shrink-0 bg-[#D6B46E] text-[#241A1E]">
                    {s.dimensions}
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-[#6E4E56] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#541C2D] shrink-0" />
                  {s.locationDetail} · {s.area}
                </span>
              </div>
            </Link>
          ))}
        </div>
        {filteredSites.length > MOBILE_SITES && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="md:hidden self-center px-7 py-3 rounded-full border border-[#541C2D]/30 text-[#541C2D] font-bold text-sm"
          >
            Show all {filteredSites.length} sites
          </button>
        )}
      </section>
    </div>
  );
}
