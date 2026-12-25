"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MARQUEE_WORDS = [
  "Auto Panel Branding",
  "Bus Shelters Branding",
  "Bus Branding",
  "Hoarding Advertising",
  "Mobile Van Branding",
  "Traffic Signage Boards",
  "Newspaper Inserts",
];

const FEATURED_FORMATS = [
  {
    n: "01",
    t: "Hoarding Advertising",
    short: "Roadside & junction sites",
    d: "Large-format outdoor advertising at strategic roadside and junction locations.",
    image: "/images/services/hoarding-advertising-hero.png",
    slug: "hoarding-advertising",
    specs: [
      { k: "FORMAT", v: "Outdoor Billboards" },
      { k: "PLACEMENT", v: "Roadside & Junctions" },
      { k: "COVERAGE", v: "Available Locations" },
    ],
  },
  {
    n: "02",
    t: "Auto Panel Branding",
    short: "City auto-rickshaw routes",
    d: "High-visibility branding on auto-rickshaw panels to promote brands across city routes.",
    image: "/images/services/auto-panel-branding-hero.png",
    slug: "auto-panel-branding",
    specs: [
      { k: "MEDIA", v: "Auto Exterior" },
      { k: "FORMAT", v: "Full / Partial Panel" },
      { k: "COVERAGE", v: "Available Areas" },
    ],
  },
  {
    n: "03",
    t: "Bus Shelters Branding",
    short: "Daily commuter shelters",
    d: "Strategic advertising placements at bus shelters to connect with daily commuters.",
    image: "/images/services/bus-shelters-branding-hero.png",
    slug: "bus-shelters-branding",
    specs: [
      { k: "MEDIA", v: "Bus Shelter" },
      { k: "FORMAT", v: "Shelter Advertising" },
      { k: "COVERAGE", v: "Available Locations" },
    ],
  },
  {
    n: "04",
    t: "Bus Branding",
    short: "Bus exteriors & panels",
    d: "Eye-catching branding across bus exteriors and selected advertising panels.",
    image: "/images/services/bus-branding-hero.png",
    slug: "bus-branding",
    specs: [
      { k: "MEDIA", v: "Bus Exterior" },
      { k: "FORMAT", v: "Full / Partial Branding" },
      { k: "COVERAGE", v: "Available Routes" },
    ],
  },
];

export function FormatShowcase() {
  const [fmt, setFmt] = useState(0);
  const [fp, setFp] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFp((prev) => {
        if (prev >= 1) {
          setFmt((f) => (f + 1) % FEATURED_FORMATS.length);
          return 0;
        }
        return prev + 0.02;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const cur = FEATURED_FORMATS[fmt];
  const marqueeList = [
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
    ...MARQUEE_WORDS,
  ];

  return (
    <>
      {/* Tilted Gold Marquee */}
      <div className="overflow-x-hidden">
        <div className="bg-gradient-to-r from-[#B9955B] via-[#D6B46E] to-[#B9955B] text-[#241A1E] py-5 -rotate-[1.5deg] -mx-5 overflow-hidden shadow-sm">
        <div className="flex w-max whitespace-nowrap animate-marquee">
          {marqueeList.map((w, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-9 pr-9 font-display font-black text-2xl sm:text-3xl uppercase tracking-[-0.02em]"
            >
              {w}
              <span className="text-lg">✦</span>
            </span>
          ))}
        </div>
        </div>
      </div>

      {/* Pick your stage */}
      <section
        id="formats"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-28 pb-24 flex flex-col gap-12"
      >
        <div className="flex flex-wrap justify-between items-end gap-6">
          <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] leading-[0.92] tracking-[-0.03em] uppercase text-[#241A1E]">
            Pick your{" "}
            <span className="font-serif-accent italic font-normal normal-case text-[#541C2D]">
              stage.
            </span>
          </h2>
          <div className="flex flex-col gap-3 max-w-[380px]">
            <p className="text-base sm:text-lg text-[#6E4E56]">
              Four core ways to own the street. Choose one to see sizes and what
              it&apos;s best for.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7A5C2E] hover:text-[#241A1E] transition-colors"
            >
              Explore Our Advertising Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Left Format List */}
          <div className="flex flex-col gap-2.5">
            {FEATURED_FORMATS.map((f, i) => {
              const on = i === fmt;
              return (
                <button
                  key={f.n}
                  type="button"
                  onClick={() => {
                    setFmt(i);
                    setFp(0);
                  }}
                  onMouseEnter={() => {
                    setFmt(i);
                    setFp(0);
                  }}
                  className={`relative overflow-hidden text-left cursor-pointer grid grid-cols-[56px_1fr_auto] gap-4 items-center p-5 sm:p-6 rounded-[22px] glass-card transition-all duration-300 ${
                    on ? "bg-white/80 translate-x-2" : "bg-white/40"
                  }`}
                >
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-lg transition-all ${
                      on
                        ? "bg-gradient-to-br from-[#D6B46E] to-[#B9955B] text-[#241A1E]"
                        : "bg-[#B9955B]/15 text-[#7A5C2E]"
                    }`}
                  >
                    {f.n}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-[-0.01em] text-[#241A1E]">
                      {f.t}
                    </span>
                    <span className="text-sm text-[#6E4E56]">{f.short}</span>
                  </span>
                  <ArrowRight
                    className={`w-5 h-5 text-[#7A5C2E] transition-transform ${
                      on ? "translate-x-1" : ""
                    }`}
                  />
                  <span
                    className="absolute left-0 bottom-0 h-[3px] bg-gradient-to-r from-[#B9955B] to-[#D6B46E] transition-all duration-100"
                    style={{ width: on ? `${Math.round(fp * 100)}%` : "0%" }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Preview Card — Landscape 16:9 full-image presentation */}
          <div className="relative aspect-[16/9] w-full rounded-[28px] overflow-hidden bg-[#281018] border border-white/85 shadow-[0_30px_80px_rgba(122,82,30,0.16)] self-center">
            {FEATURED_FORMATS.map((f, i) => {
              const on = i === fmt;
              return (
                <div
                  key={f.n}
                  className="absolute inset-0 transition-all duration-700"
                  style={{
                    opacity: on ? 1 : 0,
                    transform: on ? "scale(1)" : "scale(1.03)",
                    pointerEvents: on ? "auto" : "none",
                  }}
                >
                  <Image
                    src={f.image}
                    alt={`${f.t} example`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
              );
            })}

            <div className="absolute top-5 left-5 pointer-events-none px-4 py-2 rounded-full text-xs font-bold tracking-[0.1em] text-[#241A1E] glass-card">
              {cur.n} / 04 · {cur.t}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
