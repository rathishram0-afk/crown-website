"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Play, X, Maximize2 } from "lucide-react";
import { GlossyButton } from "@/components/ui/GlossyButton";

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "tvs-emerald",
    title: "TVS Emerald",
    image: "/images/portfolio/tvs-emerald.webp",
  },
  {
    id: "omr",
    title: "OMR Outdoor Campaign",
    image: "/images/portfolio/omr.webp",
  },
  {
    id: "florence",
    title: "Florence",
    image: "/images/portfolio/florence.webp",
  },
  {
    id: "bharathi-homes",
    title: "Bharathi Homes",
    image: "/images/portfolio/bharathi-homes.webp",
  },
  {
    id: "tvs",
    title: "TVS",
    image: "/images/portfolio/tvs.webp",
  },
  {
    id: "florence-billboard",
    title: "Florence Billboard",
    image: "/images/portfolio/florence-billboard.webp",
  },
  {
    id: "florence-outdoor",
    title: "Florence Outdoor",
    image: "/images/portfolio/florence-outdoor.webp",
  },
];

export default function PortfolioPage() {
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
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

          {/* 7 Original Portfolio WebP Images — Uniform 2-Column Landscape 16:9 Grid on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PORTFOLIO_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left rounded-2xl overflow-hidden bg-[#F8F5F0] text-[#241A1E] border border-[#D6B46E]/25 shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6B46E] cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-[16/9] w-full bg-[#1C0B11] overflow-hidden shrink-0">
                  {/* Softly blurred background fill eliminates black sidebars on portrait/collage photos */}
                  <Image
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover scale-110 blur-xl opacity-45 brightness-75 pointer-events-none"
                  />
                  <Image
                    src={item.image}
                    alt={`${item.title} campaign photo`}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="relative z-10 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#281018]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="px-5 py-4 flex items-center justify-between gap-3">
                  <h2 className="font-display font-bold text-lg text-[#241A1E] truncate">
                    {item.title}
                  </h2>
                  <span className="w-8 h-8 rounded-full border border-[#541C2D]/20 text-[#541C2D] flex items-center justify-center shrink-0 group-hover:bg-[#541C2D] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Installation in Action — Immediately Below Portfolio Gallery */}
          <div className="pt-4">
            <div className="rounded-3xl overflow-hidden border border-[#D6B46E]/30 bg-gradient-to-br from-[#3B1421] to-[#281018] grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xl">
              {/* Video Player / Preview */}
              <div className="lg:col-span-7 relative aspect-video w-full bg-[#1C0B11] overflow-hidden">
                {videoStarted ? (
                  <video
                    ref={videoRef}
                    src="/videos/outdoor-bill.webm"
                    controls
                    playsInline
                    preload="metadata"
                    poster="/images/portfolio/tvs-emerald.webp"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={handlePlayVideo}
                    aria-label="Play Installation in Action video"
                    className="group relative w-full h-full block cursor-pointer"
                  >
                    <Image
                      src="/images/portfolio/tvs-emerald.webp"
                      alt="Installation in Action preview"
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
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
              <div className="lg:col-span-5 p-7 sm:p-10 space-y-4">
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

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-[4/3] rounded-2xl overflow-hidden bg-[#1C0B11]"
          >
            <Image
              src={lightboxItem.image}
              alt={`${lightboxItem.title} campaign photo, enlarged`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
