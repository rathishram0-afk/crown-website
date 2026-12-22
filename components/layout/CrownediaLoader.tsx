"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  INTRO_REPLAY_AFTER_MS,
  INTRO_SEEN_ATTR,
  INTRO_STORAGE_KEY,
} from "@/lib/utils/intro";

function introSeenRecently(): boolean {
  try {
    const t = Number(localStorage.getItem(INTRO_STORAGE_KEY));
    return t > 0 && Date.now() - t < INTRO_REPLAY_AFTER_MS;
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    localStorage.setItem(INTRO_STORAGE_KEY, String(Date.now()));
  } catch {
    // Storage blocked (private mode etc.): intro may replay, which is harmless.
  }
}

/** After the intro finishes: hide it instantly on client-side navigations back to "/". */
function hideIntroForThisPageLoad() {
  document.documentElement.setAttribute(INTRO_SEEN_ATTR, "");
}

/**
 * Intro video loader. Rendered from the root layout but only on the homepage, and only
 * once per 24 hours per browser. The ~6.9 MB video is requested only when it will play.
 */
export function CrownediaLoader() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <CrownediaLoaderVideo />;
}

type Phase = "checking" | "playing" | "fading" | "done";

function CrownediaLoaderVideo() {
  // Server render and first client render are identical ("checking": overlay, no video).
  const [phase, setPhase] = useState<Phase>("checking");
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase("fading");
    setTimeout(() => {
      hideIntroForThisPageLoad();
      setPhase("done");
    }, 450);
  };

  useEffect(() => {
    if (introSeenRecently()) {
      hideIntroForThisPageLoad();
      setPhase("done");
      return;
    }
    markIntroSeen(); // mark at start so leaving mid-intro doesn't replay it
    setPhase("playing");
    // Safety fallback so slow networks or decoder errors never block the homepage
    const fallback = setTimeout(finishIntro, 12000);
    return () => clearTimeout(fallback);
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-intro-loader
      role="status"
      aria-label="Loading CROWNEDIA"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#541C2D] px-3 sm:px-6 transition-opacity duration-500 ease-out will-change-[opacity] ${
        phase === "fading" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {phase !== "checking" && (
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
      )}
    </div>
  );
}
