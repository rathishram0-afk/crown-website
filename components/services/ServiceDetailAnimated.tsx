"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Service } from "@/types/database";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { ServiceImagePlaceholder } from "@/components/services/ServiceImagePlaceholder";
import {
  pageTransition,
  revealFromLeft,
  revealImage,
  revealMaskedLeftToRight,
  revealText,
  staggerCards,
} from "@/lib/animations/gsap";

interface ServiceDetailAnimatedProps {
  service: Service;
}

export function ServiceDetailAnimated({ service }: ServiceDetailAnimatedProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      pageTransition(".sd-page");
      revealImage(".sd-image");
      revealText(".sd-category", { delay: 0.08 });
      revealMaskedLeftToRight(".sd-heading-line", { delay: 0.16, stagger: 0.1 });
      revealFromLeft(".sd-desc");
      staggerCards(".sd-spec", ".sd-specs-grid");
      staggerCards(".sd-feature", ".sd-features-list");
      revealText(".sd-cta", { delay: 0.35 });
    }, rootRef);

    return () => ctx.revert();
  }, [service.slug]);

  return (
    <div
      ref={rootRef}
      className="sd-page max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 space-y-12"
    >
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#541C2D] hover:text-[#B9955B] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all services
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left: Sticky Cinematic Image on Desktop */}
        <div className="sd-image lg:sticky lg:top-24 relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#B9955B]/30 shadow-lg bg-[#281018]">
          <ServiceImagePlaceholder
            src={service.main_image}
            alt={service.title}
            title={service.title}
            priority
          />
        </div>

        {/* Right: Editorial Content */}
        <div className="space-y-6">
          <span className="sd-category inline-block px-3.5 py-1 rounded-full bg-[#541C2D]/10 text-[#541C2D] text-xs font-bold uppercase tracking-wider">
            {service.category}
          </span>

          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#241A1E] leading-[1.06]">
            {service.title.split(" ").map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                <span className="sd-heading-line inline-block">{word}</span>
              </span>
            ))}
          </h1>

          <p className="sd-desc text-base sm:text-lg text-[#9C7880] leading-relaxed">
            {service.description}
          </p>

          {/* Specs */}
          <div className="sd-specs-grid grid grid-cols-3 gap-3">
            {service.specs.map((sp) => (
              <div
                key={sp.label}
                className="sd-spec glass-card rounded-2xl p-4 flex flex-col gap-1"
              >
                <span className="text-[11px] font-bold tracking-[0.12em] text-[#B9955B]">
                  {sp.label}
                </span>
                <span className="text-sm font-bold text-[#241A1E]">
                  {sp.value}
                </span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="space-y-3 pt-2">
            <h2 className="font-display font-bold text-sm uppercase tracking-wider text-[#241A1E]">
              Key Features
            </h2>
            <ul className="sd-features-list space-y-2.5">
              {service.features.map((feat) => (
                <li
                  key={feat}
                  className="sd-feature flex items-start gap-2.5 text-sm sm:text-base text-[#241A1E]/85"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#B9955B] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-cta pt-4 flex flex-wrap gap-3">
            <GlossyButton
              href={`/quote?service=${encodeURIComponent(service.title)}`}
              variant="gold"
            >
              Enquire for {service.title}
              <ArrowRight className="w-4 h-4" />
            </GlossyButton>
            <GlossyButton href="/locations" variant="burgundy">
              Browse Locations
            </GlossyButton>
          </div>
        </div>
      </div>
    </div>
  );
}
