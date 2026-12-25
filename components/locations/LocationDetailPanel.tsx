"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
  Navigation,
  ImageIcon,
  Calendar,
  Clock,
} from "lucide-react";
import { InventoryLocation } from "@/lib/data/locations";
import { preloadImage } from "@/lib/utils/preloadImage";
import {
  getLocationDisplay,
  getLocationQuoteHref,
} from "@/lib/utils/locationDisplay";

interface LocationDetailPanelProps {
  location: InventoryLocation;
  onClose: () => void;
  onFocusMap: () => void;
}

export function LocationDetailPanel({
  location,
  onClose,
  onFocusMap,
}: LocationDetailPanelProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [imgLoadedMap, setImgLoadedMap] = useState<Record<string, boolean>>({});
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = React.useRef<number | null>(null);

  useEffect(() => {
    setPhotoIndex(0);
    setLightboxOpen(false);
    // Preload all photos of the selected location immediately
    location.photos.forEach((p) => preloadImage(p));
  }, [location.id, location.photos]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) setLightboxOpen(false);
      if (location.photos.length > 1) {
        if (e.key === "ArrowLeft")
          setPhotoIndex(
            (i) => (i - 1 + location.photos.length) % location.photos.length
          );
        if (e.key === "ArrowRight")
          setPhotoIndex((i) => (i + 1) % location.photos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, location.photos.length]);

  const photos = location.photos;
  const hasMultiple = photos.length > 1;
  const currentSrc = photos[photoIndex] || "";
  const isError = imgErrorMap[currentSrc];
  const isLoaded = imgLoadedMap[currentSrc];
  const outlinePoints = location.billboardOutlines?.[currentSrc];

  const prevPhoto = () =>
    setPhotoIndex((i) => (i - 1 + photos.length) % photos.length);
  const nextPhoto = () => setPhotoIndex((i) => (i + 1) % photos.length);

  return (
    <>
      <div className="glass-card rounded-3xl overflow-hidden flex flex-col bg-[#FFFFFF]/95 border border-[#B9955B]/35 shadow-2xl">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#541C2D] text-white">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#D6B46E] truncate">
            {location.area}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location details"
            className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Photo / Gallery */}
        <div
          className="relative aspect-[16/10] w-full bg-[#281018] overflow-hidden"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || !hasMultiple) return;
            const dx = e.changedTouches[0]?.clientX - touchStartX.current;
            if (dx > 40) prevPhoto();
            if (dx < -40) nextPhoto();
            touchStartX.current = null;
          }}
        >
          {!isError && currentSrc && !isLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#F8F5F0]/15 animate-pulse flex items-center justify-center"
            >
              <span className="w-6 h-6 rounded-full border-2 border-[#D6B46E] border-t-transparent animate-spin" />
            </div>
          )}

          {!isError && currentSrc ? (
            <>
              <Image
                key={currentSrc}
                src={currentSrc}
                alt={`${getLocationDisplay(location).title} photo ${photoIndex + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                onLoad={() =>
                  setImgLoadedMap((prev) => ({ ...prev, [currentSrc]: true }))
                }
                onError={() =>
                  setImgErrorMap((prev) => ({ ...prev, [currentSrc]: true }))
                }
                onClick={() => setLightboxOpen(true)}
                className="object-cover cursor-zoom-in transition-opacity duration-200"
              />
              {outlinePoints && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full pointer-events-none z-10"
                >
                  <polygon
                    points={outlinePoints}
                    fill="rgba(220, 38, 38, 0.14)"
                    stroke="#EF4444"
                    strokeWidth="0.9"
                  />
                </svg>
              )}
              {outlinePoints && (
                <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded bg-red-600/90 text-white text-[9px] font-bold uppercase tracking-wider pointer-events-none">
                  ADVERTISING SPACE
                </span>
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#541C2D] via-[#3B1421] to-[#281018] text-white">
              <div className="w-10 h-10 rounded-xl bg-[#D6B46E]/15 border border-[#D6B46E]/35 flex items-center justify-center text-[#D6B46E] mb-2">
                <ImageIcon className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-sm text-white/95">
                {getLocationDisplay(location).title}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6B46E] mt-1">
                Photo Coming Soon
              </span>
            </div>
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#281018]/75 text-white flex items-center justify-center hover:bg-[#541C2D] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#281018]/75 text-white flex items-center justify-center hover:bg-[#541C2D] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#281018]/80 text-white text-[11px] font-bold">
                {photoIndex + 1} / {photos.length}
              </span>
            </>
          )}

          {!isError && currentSrc && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand photo"
              className="absolute bottom-3 right-3 p-2 rounded-full bg-[#281018]/75 text-white hover:bg-[#541C2D] cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Details */}
        <div className="p-5 space-y-4">
          {hasMultiple && (
            <div className="flex gap-2">
              {photos.map((p, idx) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhotoIndex(idx)}
                  className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === photoIndex
                      ? "border-[#541C2D] ring-2 ring-[#D6B46E]/60"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={p}
                    alt={`${getLocationDisplay(location).title} thumbnail ${idx + 1}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
          <div>
            {(() => {
              const disp = getLocationDisplay(location);
              return (
                <>
                  <h2 className="font-display font-bold text-xl text-[#241A1E]">
                    {disp.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#7A5C2E] mt-0.5">
                    {disp.subtitle}
                  </p>
                </>
              );
            })()}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {location.landmark && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20 col-span-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Landmark
                </span>
                <span className="text-sm font-bold text-[#241A1E]">
                  {location.landmark}
                </span>
              </div>
            )}
            {location.direction && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20 col-span-2">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Direction
                </span>
                <span className="text-sm font-bold text-[#241A1E]">
                  {location.direction}
                </span>
              </div>
            )}
            {location.mediaType && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Media Type
                </span>
                <span className="text-sm font-bold text-[#541C2D]">
                  {location.mediaType}
                </span>
              </div>
            )}
            <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                Dimensions
              </span>
              <span className="text-sm font-bold text-[#541C2D]">
                {location.dimensions}
              </span>
            </div>
            {location.widthFt && location.heightFt && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Total Area
                </span>
                <span className="text-sm font-bold text-[#541C2D]">
                  {(location.widthFt * location.heightFt).toLocaleString()} Sq.Ft
                </span>
              </div>
            )}
            {location.lighting && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Lighting
                </span>
                <span className="text-sm font-bold text-[#241A1E]">
                  {location.lighting}
                </span>
              </div>
            )}
            {location.availability && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Availability
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  {location.availability}
                </span>
              </div>
            )}
            {location.sides && (
              <div className="p-3 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/20">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                  Sides
                </span>
                <span className="text-sm font-bold text-[#241A1E]">
                  {location.sides}
                </span>
              </div>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#241A1E]/80 flex items-start gap-2 leading-relaxed">
            <MapPin className="w-4 h-4 text-[#541C2D] shrink-0 mt-0.5" />
            <span>{location.address}</span>
          </p>

          {(location.captureDate || location.captureTime) && (
            <div className="p-3.5 rounded-xl bg-[#F8F5F0] border border-[#B9955B]/25 space-y-2">
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9955B]">
                Photo Documentation
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {location.captureDate && (
                  <div className="flex items-start gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#541C2D] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#9C7880] leading-tight">
                        Photo Captured
                      </span>
                      <span className="font-bold text-[#241A1E]">
                        {location.captureDate}
                      </span>
                    </div>
                  </div>
                )}
                {location.captureTime && (
                  <div className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#541C2D] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] text-[#9C7880] leading-tight">
                        Capture Time
                      </span>
                      <span className="font-bold text-[#241A1E]">
                        {location.captureTime}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {!location.coordinatesVerified && (
            <p className="text-[11px] text-[#6E4E56] italic">
              Map pin uses approximate area coordinates (pending exact GPS
              confirmation).
            </p>
          )}

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href={getLocationQuoteHref(location)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 glossy-gold-btn px-4 py-3 rounded-full text-xs sm:text-sm font-bold"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={onFocusMap}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-[#541C2D]/25 text-[#541C2D] hover:bg-[#541C2D] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              View on Map
            </button>
            <Link
              href={`/locations/${location.slug}`}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-[#541C2D] text-white hover:bg-[#3B1421] text-xs sm:text-sm font-bold transition-colors"
            >
              View Full Details
              <Maximize2 className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && !isError && currentSrc && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative w-full max-w-4xl aspect-[16/10]">
            <Image
              src={currentSrc}
              alt={`${getLocationDisplay(location).title} full view`}
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
