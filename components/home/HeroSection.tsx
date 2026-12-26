"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/animations/gsap";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { CrownediaStarfield } from "@/components/ui/CrownediaStarfield";

export function HeroSection() {
  const beamsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !beamsRef.current) return;
    if (window.innerWidth < 768) return; // Keep mobile lightweight

    const ctx = gsap.context(() => {
      gsap.to(".hero-beam-1", {
        xPercent: 8,
        yPercent: 4,
        opacity: 0.75,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-beam-2", {
        xPercent: -6,
        yPercent: -4,
        opacity: 0.55,
        duration: 13,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, beamsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden min-h-[100svh] flex items-center text-white bg-[#281018]"
    >
      <Image
        src="/images/hero/crownedia-hero-background.png"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(max-width: 767px) 180vw, 100vw"
        className="object-cover object-[72%_center] md:object-center"
      />
      {/* Left-to-Right Burgundy Glass Overlay (keeps right-side billboard unobstructed) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(35, 8, 20, 0.85) 0%, rgba(65, 15, 35, 0.54) 40%, rgba(35, 8, 20, 0.10) 75%, rgba(35, 8, 20, 0.02) 100%)",
        }}
      />

      {/* Mobile bottom-up contrast scrim for readability on narrow screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(35, 8, 20, 0.35) 0%, rgba(35, 8, 20, 0.65) 100%)",
        }}
      />

      {/* Champagne Gold Background Beams & Soft Ambient Glow */}
      <div
        ref={beamsRef}
        aria-hidden="true"
        className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="hero-beam-1 absolute -top-1/3 left-[10%] w-[70%] h-[160%] -rotate-12 opacity-50"
          style={{
            background:
              "linear-gradient(90deg, transparent 42%, rgba(214, 180, 110, 0.14) 50%, transparent 58%)",
          }}
        />
        <div
          className="hero-beam-2 absolute -top-1/4 left-[28%] w-[55%] h-[150%] -rotate-12 opacity-35"
          style={{
            background:
              "linear-gradient(90deg, transparent 45%, rgba(228, 198, 135, 0.12) 50%, transparent 55%)",
          }}
        />
        <div
          className="absolute top-[15%] left-[18%] w-[520px] h-[520px] rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(214, 180, 110, 0.16) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-24">
        <div className="max-w-[560px] flex flex-col gap-6">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex self-start items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D6B46E]/40 text-xs font-semibold tracking-[0.16em] uppercase text-[#D6B46E]"
          >
            <span className="w-2 h-2 rounded-full bg-[#D6B46E]" />
            Chennai Outdoor Media
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="font-display font-bold text-[clamp(40px,5.2vw,74px)] leading-[1.02] tracking-[-0.02em] uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
          >
            MAKE THE CITY
            <br />
            LOOK AT
            <br />
            <span className="font-serif-accent italic font-semibold normal-case text-[#D6B46E]">
              your Brand.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="text-base sm:text-lg leading-relaxed text-white/90 max-w-[460px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
          >
            Premium Outdoor Advertising Solutions Across Chennai.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="flex flex-wrap gap-3.5 pt-2"
          >
            <GlossyButton href="/locations" variant="gold">
              Explore Locations
              <ArrowRight className="w-4 h-4" />
            </GlossyButton>
            <GlossyButton href="/quote" variant="burgundy">
              Get a Quote
            </GlossyButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
