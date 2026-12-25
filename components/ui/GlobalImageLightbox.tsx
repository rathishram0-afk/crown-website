"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

export function GlobalImageLightbox() {
  const [src, setSrc] = useState<string | null>(null);
  const [alt, setAlt] = useState<string>("");
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const draggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const pinchDistRef = useRef<number | null>(null);
  const lastTapRef = useRef(0);

  const resetView = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const close = useCallback(() => {
    setSrc(null);
    resetView();
  }, [resetView]);

  const clampScale = (s: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, s));

  // Global delegated click listener — zero cost to pages & zero layout changes
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const img = target.closest("img") as HTMLImageElement | null;
      if (!img) return;

      // Ignore tiny icons, logos, map tiles/pins, loader GIFs, hidden/decorative images
      const s = img.currentSrc || img.src || "";
      if (
        !s ||
        img.closest("[data-no-lightbox]") ||
        img.closest("[data-intro-loader]") ||
        img.closest(".leaflet-container") ||
        img.getAttribute("aria-hidden") === "true" ||
        s.includes("crownedia-crown") ||
        s.includes("crown-map-pin") ||
        s.includes("/images/clients/") ||
        s.endsWith(".gif") ||
        img.getBoundingClientRect().width < 90 ||
        img.getBoundingClientRect().height < 90
      ) {
        return;
      }

      // If the image sits inside a link or button that navigates away, don't hijack navigation
      if (img.closest("a[href]")) return;

      e.preventDefault();
      e.stopPropagation();
      setSrc(s);
      setAlt(img.alt || "CROWNEDIA image preview");
      resetView();
    };

    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [resetView]);

  // Lock background scroll & handle Escape key while open
  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [src, close]);

  if (!src) return null;

  const zoomBy = (delta: number) => {
    setScale((prev) => {
      const next = clampScale(Number((prev + delta).toFixed(2)));
      if (next === 1) setPos({ x: 0, y: 0 });
      return next;
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image zoom viewer"
      data-no-lightbox
      onClick={close}
      onWheel={(e) => {
        e.preventDefault();
        zoomBy(e.deltaY < 0 ? 0.3 : -0.3);
      }}
      className="fixed inset-0 z-[10000] bg-[#16070D]/95 backdrop-blur-sm flex items-center justify-center p-4 touch-none select-none"
    >
      {/* Controls Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed top-4 right-4 z-[10001] flex items-center gap-2 bg-[#281018]/90 border border-[#D6B46E]/35 rounded-full px-3 py-1.5 shadow-xl"
      >
        <button
          type="button"
          onClick={() => zoomBy(-0.5)}
          aria-label="Zoom out"
          className="p-1.5 rounded-full text-white hover:text-[#D6B46E] transition-colors cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-xs font-bold text-[#D6B46E] min-w-[42px] text-center tabular-nums">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          onClick={() => zoomBy(0.5)}
          aria-label="Zoom in"
          className="p-1.5 rounded-full text-white hover:text-[#D6B46E] transition-colors cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Reset zoom"
          className="p-1.5 rounded-full text-white hover:text-[#D6B46E] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-[#D6B46E]/30 mx-0.5" />
        <button
          type="button"
          onClick={close}
          aria-label="Close image viewer"
          className="p-1.5 rounded-full text-white hover:text-[#D6B46E] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Zoomable & Pannable Image */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        onClick={(e) => {
          e.stopPropagation();
          const now = Date.now();
          if (now - lastTapRef.current < 280) {
            if (scale > 1) {
              resetView();
            } else {
              setScale(2.5);
            }
          }
          lastTapRef.current = now;
        }}
        onPointerDown={(e) => {
          if (scale <= 1) return;
          draggingRef.current = true;
          dragStartRef.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current || scale <= 1) return;
          setPos({
            x: e.clientX - dragStartRef.current.x,
            y: e.clientY - dragStartRef.current.y,
          });
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 2) {
            const dx = e.touches[0].clientX - e.touches[1].clientX;
            const dy = e.touches[0].clientY - e.touches[1].clientY;
            const dist = Math.hypot(dx, dy);
            if (pinchDistRef.current !== null) {
              const delta = (dist - pinchDistRef.current) / 160;
              zoomBy(delta);
            }
            pinchDistRef.current = dist;
          }
        }}
        onTouchEnd={() => {
          pinchDistRef.current = null;
          draggingRef.current = false;
        }}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
          transition: draggingRef.current ? "none" : "transform 160ms ease-out",
          cursor: scale > 1 ? "grab" : "zoom-in",
        }}
        className="max-w-[96vw] max-h-[88vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
      />
    </div>
  );
}
