"use client";

import React from "react";
import dynamic from "next/dynamic";
import { InventoryLocation } from "@/lib/data/locations";

const LeafletMapInner = dynamic(
  () => import("@/components/maps/LeafletMapInner"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[420px] sm:h-[520px] lg:h-[calc(100vh-190px)] rounded-3xl glass-card flex items-center justify-center text-sm text-[#541C2D] font-semibold">
        Loading Chennai Map...
      </div>
    ),
  }
);

interface LeafletLocationsMapProps {
  locations: InventoryLocation[];
  selectedId: string | null;
  onSelectLocation: (loc: InventoryLocation) => void;
  focusTrigger?: number;
  heightClass?: string;
  fitMaxZoom?: number;
  showResetButton?: boolean;
}

export function LeafletLocationsMap({
  locations,
  selectedId,
  onSelectLocation,
  focusTrigger,
  heightClass,
  fitMaxZoom,
  showResetButton,
}: LeafletLocationsMapProps) {
  return (
    <LeafletMapInner
      locations={locations}
      selectedId={selectedId}
      onSelectLocation={onSelectLocation}
      focusTrigger={focusTrigger}
      heightClass={heightClass}
      fitMaxZoom={fitMaxZoom}
      showResetButton={showResetButton}
    />
  );
}
