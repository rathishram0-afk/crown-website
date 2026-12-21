"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function WordReveal({
  text,
  className = "",
  delay = 0.1,
}: WordRevealProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion() || !wrapRef.current) return;

    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      const words = wrapRef.current?.querySelectorAll(".wr-word");
      if (!words || words.length === 0) return;

      gsap.from(words, {
        y: isMobile ? 12 : 22,
        opacity: 0,
        duration: isMobile ? 0.45 : 0.65,
        delay,
        stagger: isMobile ? 0.025 : 0.04,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <span ref={wrapRef} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="wr-word inline-block mr-[0.26em]">
          {word}
        </span>
      ))}
    </span>
  );
}
