"use client";

import React, { useEffect, useRef, useState } from "react";
import { InventoryLocation } from "@/lib/data/locations";
import { LeafletLocationsMap } from "@/components/maps/LeafletLocationsMap";

interface LocationSiteMapProps {
  location: InventoryLocation;
  heightClass?: string;
}

const noop = () => {};

/**
 * Single-site Leaflet map for location detail pages.
 * The map bundle and tiles are only requested once the map nears the viewport,
 * which keeps them off the critical path on mobile where the map sits below the fold.
 */
export function LocationSiteMap({
  location,
  heightClass = "h-[260px] sm:h-[340px] lg:h-[380px]",
}: LocationSiteMapProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = holderRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // Fixed-height, clipped holder: reserves space so the map loading never shifts layout.
    <div ref={holderRef} className={`w-full ${heightClass} rounded-3xl overflow-hidden`}>
      {visible ? (
        <LeafletLocationsMap
          locations={[location]}
          selectedId={location.id}
          onSelectLocation={noop}
          heightClass={heightClass}
          fitMaxZoom={location.coordinatesVerified ? 16 : 14}
          showResetButton={false}
        />
      ) : (
        <div
          className={`w-full ${heightClass} rounded-3xl glass-card flex items-center justify-center text-sm text-[#541C2D] font-semibold`}
        >
          Loading map…
        </div>
      )}
    </div>
  );
}
