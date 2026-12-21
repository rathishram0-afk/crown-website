"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { CrownediaStarfield } from "@/components/ui/CrownediaStarfield";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      // 1. Slow, deliberate fixed-position clip-path image reveal & divider
      tl.fromTo(
        ".about-img-wrap",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.85,
          ease: "power2.inOut",
          clearProps: "clipPath",
        },
        0
      )
        .fromTo(
          ".about-divider",
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.1,
            ease: "power2.inOut",
            transformOrigin: "top center",
          },
          0.2
        )
        // 2. Eyebrow label
        .from(
          ".about-eyebrow",
          {
            y: 14,
            opacity: 0,
            letterSpacing: "0.3em",
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,letterSpacing",
          },
          0.15
        )
        // 3. Heading line-by-line with subtle blur-to-sharp
        .from(
          ".about-heading-line",
          {
            y: isMobile ? 28 : 45,
            opacity: 0,
            filter: "blur(4px)",
            duration: isMobile ? 0.85 : 1.05,
            stagger: 0.14,
            ease: "power4.out",
            clearProps: "transform,filter",
          },
          0.28
        )
        // 4. Description progressive line-by-line reveal
        .from(
          ".about-desc-line",
          {
            y: isMobile ? 16 : 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.55
        )
        // 5. CTA button last
        .from(
          ".about-cta",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.8
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full max-w-[1440px] mx-auto px-0 sm:px-8 lg:px-14 pb-20"
    >
      <div className="relative glossy-burgundy-panel w-full rounded-none sm:rounded-3xl p-0 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-[1.18fr_auto_0.95fr] gap-0 sm:gap-8 lg:gap-12 items-center overflow-hidden">
        {/* Subtle Champagne Gold Ambient Starfield */}
        <CrownediaStarfield density="subtle" speed={34} factor={0.02} />
        {/* Soft Ambient Champagne Gold Glow */}
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-20 w-[440px] h-[440px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(214, 180, 110, 0.28) 0%, transparent 68%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(214, 180, 110, 0.18) 0%, transparent 70%)",
          }}
        />
        {/* LEFT: Large Landscape CROWNEDIA Billboard Image */}
        <div className="about-img-wrap relative w-full aspect-[4/3] rounded-none sm:rounded-2xl overflow-hidden bg-[#281018] shadow-xl">
          <Image
            src="/images/about/about-crownedia-billboard.png"
            alt="CROWNEDIA outdoor advertising billboard in Chennai"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="about-img object-cover"
          />
        </div>

        {/* CENTER: Thin Champagne-Gold Divider (Desktop only) */}
        <div
          aria-hidden="true"
          className="about-divider hidden lg:block w-[1.5px] h-full min-h-[260px] bg-gradient-to-b from-[#D6B46E] via-[#B9955B] to-[#D6B46E]/20 origin-top"
        />

        {/* RIGHT: Editorial About Content */}
        <div className="flex flex-col justify-center gap-5 text-white px-5 py-8 sm:p-0">
          <span className="about-eyebrow text-xs font-bold uppercase tracking-[0.22em] text-[#D6B46E]">
            ABOUT CROWNEDIA
          </span>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-white">
            <span className="block overflow-hidden">
              <span className="about-heading-line block">
                Chennai&apos;s Trusted
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-heading-line block">
                Outdoor Advertising
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-heading-line block text-[#D6B46E]">
                Partner
              </span>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-[500px] space-y-0.5">
            <span className="block overflow-hidden">
              <span className="about-desc-line block">
                CROWNEDIA delivers high-impact outdoor advertising solutions that
                connect brands with people in the real world.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="about-desc-line block">
                From premium hoardings to fleet branding and transit media, we
                create visibility that drives results.
              </span>
            </span>
          </p>

          <div className="about-cta pt-2">
            <GlossyButton href="/about" variant="gold" className="w-full sm:w-auto group">
              KNOW MORE
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </GlossyButton>
          </div>
        </div>
      </div>
    </section>
  );
}
