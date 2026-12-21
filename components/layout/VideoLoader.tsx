"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const LOADER_SEEN_KEY = "crownedia_loader_seen";
const VIDEO_SRC = "/videos/Create_website_loading_animation_d986ad9d_1080p.mp4";

export function VideoLoader() {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const dismissedRef = useRef(false);

  const dismissLoader = () => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    try {
      sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        onComplete: () => setVisible(false),
      });
    } else {
      setVisible(false);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    try {
      if (sessionStorage.getItem(LOADER_SEEN_KEY) === "1") {
        return;
      }
    } catch {
      // Continue if sessionStorage is blocked
    }

    setVisible(true);

    // Safety timeout so loader never gets stuck
    const safetyTimer = setTimeout(() => {
      dismissLoader();
    }, 6500);

    return () => {
      clearTimeout(safetyTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const renderFrame = () => {
      if (dismissedRef.current || video.paused || video.ended) return;

      if (
        video.videoWidth > 0 &&
        video.videoHeight > 0 &&
        (canvas.width !== video.videoWidth ||
          canvas.height !== video.videoHeight)
      ) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      if (canvas.width > 0 && canvas.height > 0) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = frame.data;

        // Chroma-key green screen removal + spill suppression
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxRB = r > b ? r : b;
          const greenDiff = g - maxRB;

          if (greenDiff > 42 && g > 75) {
            // Pure green background -> transparent
            data[i + 3] = 0;
          } else if (greenDiff > 16 && g > 60) {
            // Edge feathering + green spill suppression
            const alpha = Math.max(
              0,
              Math.min(255, Math.round(255 * (1 - (greenDiff - 16) / 26)))
            );
            data[i + 1] = maxRB;
            data[i + 3] = alpha;
          }
        }

        ctx.putImageData(frame, 0, 0);
      }

      rafRef.current = requestAnimationFrame(renderFrame);
    };

    const handlePlay = () => {
      rafRef.current = requestAnimationFrame(renderFrame);
    };

    const handleEnded = () => {
      dismissLoader();
    };

    const handleError = () => {
      dismissLoader();
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("ended", handleEnded);
    video.addEventListener("error", handleError);

    video.play().catch(() => {
      dismissLoader();
    });

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("error", handleError);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading CROWNEDIA"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#541C2D] px-6"
    >
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        className="hidden"
      />
      <canvas
        ref={canvasRef}
        className="w-full max-w-[680px] max-h-[70vh] object-contain"
      />
    </div>
  );
}
