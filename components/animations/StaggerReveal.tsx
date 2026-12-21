"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface StaggerRevealProps {
  children: React.ReactNode;
  selector?: string;
  className?: string;
  stagger?: number;
}

export function StaggerReveal({
  children,
  selector = ".stagger-item",
  className = "",
  stagger = 0.1,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !containerRef.current) return;

    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const items = containerRef.current?.querySelectorAll(selector);
      if (!items || items.length === 0) return;

      gsap.from(items, {
        y: isMobile ? 16 : 26,
        opacity: 0,
        duration: isMobile ? 0.5 : 0.7,
        stagger: isMobile ? 0.06 : stagger,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [selector, stagger]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
