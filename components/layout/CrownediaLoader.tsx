"use client";

import React, { useEffect, useRef, useState } from "react";

export function CrownediaLoader() {
  const [fadingOut, setFadingOut] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFadingOut(true);
    setTimeout(() => setUnmounted(true), 450);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 1.08;
      if (video.ended) {
        finishIntro();
      }
    }
    // Safety fallback so slow networks or decoder errors never block the homepage
    const fallback = setTimeout(finishIntro, 12000);
    return () => clearTimeout(fallback);
  }, []);

  if (unmounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading CROWNEDIA"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#541C2D] px-3 sm:px-6 transition-opacity duration-500 ease-out will-change-[opacity] ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <video
        ref={videoRef}
        src="/videos/Create_website_loading_animation_d986ad9d_1080p-transparent.webm"
        autoPlay
        muted
        playsInline
        disablePictureInPicture
        preload="auto"
        loop={false}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = 1.08;
        }}
        onEnded={finishIntro}
        onError={finishIntro}
        className="w-[90vw] md:w-[640px] lg:w-[680px] max-w-[680px] h-auto max-h-[85vh] object-contain transform-gpu"
      />
    </div>
  );
}
