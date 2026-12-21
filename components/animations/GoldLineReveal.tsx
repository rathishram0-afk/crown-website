"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { cn } from "@/lib/utils";

interface GoldLineRevealProps {
  className?: string;
}

export function GoldLineReveal({ className }: GoldLineRevealProps) {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: lineRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={lineRef}
      aria-hidden="true"
      className={cn(
        "h-[1.5px] w-16 bg-gradient-to-r from-[#D6B46E] to-[#B9955B]/40 origin-left",
        className
      )}
    />
  );
}
