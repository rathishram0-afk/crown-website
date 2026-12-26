"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Play, Maximize2 } from "lucide-react";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { openLightbox } from "@/components/ui/GlobalImageLightbox";

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  width: number;
  height: number;
}

// Order matters: with these heights the photos fill 2 and 3 columns evenly.
const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "tvs-emerald",
    title: "TVS Emerald",
    image: "/images/portfolio/tvs-emerald.webp",
    width: 853,
    height: 1280,
  },
  {
    id: "florence",
    title: "Florence",
    image: "/images/portfolio/florence.webp",
    width: 853,
    height: 1280,
  },
  {
    id: "bharathi-homes",
    title: "Bharathi Homes",
    image: "/images/portfolio/bharathi-homes.webp",
    width: 853,
    height: 1280,
  },
  {
    id: "omr",
    title: "OMR Outdoor Campaign",
    image: "/images/portfolio/omr.webp",
    width: 1280,
    height: 1280,
  },
  {
    id: "florence-billboard",
    title: "Florence Billboard",
    image: "/images/portfolio/florence-billboard.webp",
    width: 1280,
    height: 1280,
  },
  {
    id: "tvs",
    title: "TVS",
    image: "/images/portfolio/tvs.webp",
    width: 853,
    height: 1280,
  },
  {
    id: "florence-outdoor",
    title: "Florence Outdoor",
    image: "/images/portfolio/florence-outdoor.webp",
    width: 853,
    height: 1280,
  },
];

const LIGHTBOX_IMAGES = PORTFOLIO_ITEMS.map((item) => ({
  src: item.image,
  alt: `${item.title} campaign photo`,
}));

export default function PortfolioPage() {
  const [videoStarted, setVideoStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    setVideoStarted(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Portfolio Gallery (Royal Burgundy Editorial Section) */}
      <section className="relative bg-gradient-to-b from-[#281018] via-[#3B1421] to-[#281018] text-white py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#D6B46E]">
              Our Portfolio
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl leading-tight">
              Showcasing{" "}
              <span className="font-serif-accent italic font-normal text-[#D6B46E]">
                Real Impact
              </span>
            </h1>
            <p className="text-sm sm:text-base text-white/75">
              Selected outdoor advertising executions across Chennai.
            </p>
          </div>

          {/* Photos keep their own shape, so nothing is cropped or padded with bars */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 lg:gap-8">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-no-lightbox
                onClick={() => openLightbox(LIGHTBOX_IMAGES, idx)}
                className="group block w-full mb-6 lg:mb-8 break-inside-avoid text-left rounded-2xl overflow-hidden bg-[#F8F5F0] text-[#241A1E] border border-[#D6B46E]/25 shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-[#D6B46E] cursor-pointer"
              >
                <span className="relative block overflow-hidden bg-[#1C0B11]">
                  <Image
                    src={item.image}
                    alt={`${item.title} campaign photo`}
                    width={item.width}
                    height={item.height}
                    priority={idx === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#281018]/75 text-white flex items-center justify-center">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </span>
                <span className="block px-5 py-4 font-display font-bold text-lg">
                  {item.title}
                </span>
              </button>
            ))}
          </div>

          {/* Installation in Action — Immediately Below Portfolio Gallery */}
          <div className="pt-4">
            <div className="rounded-3xl overflow-hidden border border-[#D6B46E]/30 bg-gradient-to-br from-[#3B1421] to-[#281018] grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[360px_1fr] items-center shadow-2xl">
              {/* Video Player / Preview (the clip was filmed upright, 9:16) */}
              <div className="relative aspect-[9/16] w-full bg-[#1C0B11] overflow-hidden">
                {videoStarted ? (
                  <video
                    ref={videoRef}
                    src="/videos/installation.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/portfolio/installation-poster.webp"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={handlePlayVideo}
                    aria-label="Play Installation in Action video"
                    data-no-lightbox
                    className="group relative w-full h-full block cursor-pointer"
                  >
                    <Image
                      src="/images/portfolio/installation-poster.webp"
                      alt="Installation in Action preview"
                      fill
                      sizes="(max-width: 767px) 100vw, 360px"
                      className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#281018]/70 via-[#281018]/25 to-transparent flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#541C2D]/90 border-2 border-[#D6B46E] text-white flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Video Copy */}
              <div className="p-7 sm:p-10 lg:p-16 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#D6B46E]/15 border border-[#D6B46E]/40 text-[#D6B46E] text-[10px] font-bold uppercase tracking-[0.2em]">
                  Behind the Scenes
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-4xl leading-tight text-white">
                  Installation in Action
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  See how we bring large-format outdoor advertising campaigns to
                  life.
                </p>
                {!videoStarted && (
                  <button
                    type="button"
                    onClick={handlePlayVideo}
                    className="inline-flex items-center gap-2 glossy-gold-btn px-6 py-3 rounded-full text-sm font-bold cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Watch Video
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12">
        <div className="glossy-burgundy-panel text-white rounded-3xl p-8 sm:p-10 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-2xl">
              Ready to launch your next outdoor campaign?
            </h2>
            <p className="text-sm text-white/80">
              Tell us your target areas and dates — we&apos;ll send a tailored
              site list.
            </p>
          </div>
          <GlossyButton href="/quote" variant="gold">
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </GlossyButton>
        </div>
      </section>
    </div>
  );
}
