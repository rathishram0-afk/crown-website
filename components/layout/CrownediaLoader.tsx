"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Module-level flag: resets to false on every fresh page load / refresh / new tab /
// return from an external site, and stays true across all internal Next.js navigations.
let introPlayedThisLoad = false;

export function CrownediaLoader() {
  const pathname = usePathname();
  if (pathname !== "/" || introPlayedThisLoad) return null;
  return <CrownediaLoaderVideo />;
}

type Phase = "checking" | "playing" | "fading" | "done";

function CrownediaLoaderVideo() {
  const [phase, setPhase] = useState<Phase>("checking");
  const finishedRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    introPlayedThisLoad = true;
    setPhase("fading");
    setTimeout(() => {
      setPhase("done");
    }, 600);
  };

  useEffect(() => {
    if (introPlayedThisLoad) {
      finishedRef.current = true;
      setPhase("done");
      return;
    }
    setPhase("playing");
    // Safety fallback only if network/decoder fails so homepage is never blocked forever
    const fallback = setTimeout(finishIntro, 15000);
    // On slow connections, skip the intro rather than hold visitors on a black screen
    const stalled = setTimeout(() => {
      if (!videoRef.current?.currentTime) finishIntro();
    }, 4000);
    return () => {
      clearTimeout(fallback);
      clearTimeout(stalled);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-intro-loader
      role="status"
      aria-label="Loading CROWNEDIA"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden px-1 sm:px-4 transition-opacity duration-[600ms] ease-out will-change-[opacity] ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {phase !== "checking" && (
        <video
          ref={videoRef}
          src="/videos/intro.mp4"
          autoPlay
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
          loop={false}
          onEnded={finishIntro}
          onError={finishIntro}
          className="w-[98vw] sm:w-[92vw] md:w-[820px] lg:w-[920px] max-w-[920px] h-auto max-h-[92vh] object-contain transform-gpu scale-[1.3] sm:scale-[1.2] select-none"
        />
      )}
    </div>
  );
}
