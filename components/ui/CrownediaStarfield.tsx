"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CrownediaStarfieldProps {
  className?: string;
  starColor?: string;
  density?: "sparse" | "subtle";
  speed?: number;
  factor?: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  vy: number;
  vx: number;
  glow: boolean;
}

export function CrownediaStarfield({
  className,
  starColor = "#D9B878",
  density = "sparse",
  speed = 30,
}: CrownediaStarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number | null = null;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];

    const initStars = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const count = isMobile
        ? density === "subtle"
          ? 35
          : 50
        : density === "subtle"
        ? 70
        : 110;

      const baseVy = Math.max(0.14, 12 / speed);

      stars = Array.from({ length: count }, () => {
        const tier = Math.random();
        if (tier > 0.88) {
          // Highlight stars
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: 2.1 + Math.random() * 0.7,
            alpha: 0.68 + Math.random() * 0.2,
            vy: baseVy * (0.8 + Math.random() * 0.6),
            vx: (Math.random() - 0.5) * 0.14,
            glow: true,
          };
        }
        if (tier > 0.55) {
          // Medium stars
          return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: 1.4 + Math.random() * 0.6,
            alpha: 0.52 + Math.random() * 0.18,
            vy: baseVy * (0.65 + Math.random() * 0.6),
            vx: (Math.random() - 0.5) * 0.1,
            glow: false,
          };
        }
        // Small stars
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.9 + Math.random() * 0.4,
          alpha: 0.38 + Math.random() * 0.17,
          vy: baseVy * (0.45 + Math.random() * 0.5),
          vx: (Math.random() - 0.5) * 0.08,
          glow: false,
        };
      });
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let last = 0;

    const draw = (now = 0) => {
      if (!reduceMotion) rafId = requestAnimationFrame(draw);
      // About 30fps is plenty for slow drift and halves the work on phones and laptops
      if (now && now - last < 30) return;
      // Speeds are per 60fps frame; scale so drift looks the same at any refresh rate
      const frames = last ? Math.min((now - last) / 16.7, 4) : 1;
      last = now;
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = starColor;
        if (s.glow) {
          ctx.shadowColor = starColor;
          ctx.shadowBlur = 6;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        s.y -= s.vy * frames;
        s.x += s.vx * frames;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        if (s.x < -4) s.x = width + 4;
        if (s.x > width + 4) s.x = -4;
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    initStars();
    draw();

    const ro = new ResizeObserver(([entry]) => {
      // Phones resize the page when the address bar hides; don't reshuffle stars for that
      const { width: w, height: h } = entry.contentRect;
      if (Math.abs(w - width) < 2 && Math.abs(h - height) < 150) return;
      initStars();
      if (reduceMotion) draw();
    });
    ro.observe(canvas);

    return () => {
      ro.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [starColor, density, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none z-[1]",
        className
      )}
    />
  );
}
