"use client";

import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Polyline, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { RotateCcw } from "lucide-react";
import { InventoryLocation } from "@/lib/data/locations";

interface LeafletMapInnerProps {
  locations: InventoryLocation[];
  selectedId: string | null;
  onSelectLocation: (loc: InventoryLocation) => void;
  focusTrigger?: number;
  heightClass?: string;
  /** Max zoom used when fitting markers into view (raise it for single-site maps). */
  fitMaxZoom?: number;
  /** Show the "All Sites" reset button. */
  showResetButton?: boolean;
}

const CHENNAI_CENTER: [number, number] = [12.92, 80.16];

function createPinIcon(isSelected: boolean) {
  const w = isSelected ? 40 : 34;
  const h = isSelected ? 52 : 45;
  return L.icon({
    iconUrl: "/images/location/crown-map-pin.png?v=2",
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    tooltipAnchor: [0, -h + 4],
    className: isSelected
      ? "drop-shadow-[0_0_8px_rgba(214,180,110,1)] drop-shadow-[0_4px_10px_rgba(84,28,45,0.75)] z-[1000]"
      : "drop-shadow-[0_3px_6px_rgba(40,16,24,0.45)]",
  });
}

function MapController({
  locations,
  selectedId,
  focusTrigger,
  fitMaxZoom,
}: {
  locations: InventoryLocation[];
  selectedId: string | null;
  focusTrigger?: number;
  fitMaxZoom: number;
}) {
  const map = useMap();
  const hasFittedRef = React.useRef(false);

  // Initial fitBounds when locations load/change — never on marker selection
  useEffect(() => {
    if (locations.length === 0) return;
    const container = map.getContainer();
    if (!container) return;

    const fitAll = () => {
      if (container.offsetWidth === 0 || container.offsetHeight === 0) return;
      map.invalidateSize();
      const size = map.getSize();
      if (!size || size.x <= 0 || size.y <= 0) return;

      const valid = locations.filter(
        (l) => Number.isFinite(l.latitude) && Number.isFinite(l.longitude)
      );
      if (valid.length === 0) return;
      const bounds = L.latLngBounds(
        valid.map((l) => [l.latitude, l.longitude] as [number, number])
      );
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: fitMaxZoom });
      hasFittedRef.current = true;
    };

    fitAll();
    const timer = setTimeout(fitAll, 300);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(container);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [locations, map, fitMaxZoom]);

  // Only pan/zoom when the user explicitly clicks "View on Map"
  useEffect(() => {
    if (!focusTrigger || focusTrigger <= 0 || !selectedId) return;
    const container = map.getContainer();
    if (!container || container.offsetWidth === 0 || container.offsetHeight === 0) return;

    const target = locations.find((l) => l.id === selectedId);
    if (
      target &&
      Number.isFinite(target.latitude) &&
      Number.isFinite(target.longitude)
    ) {
      map.stop();
      const targetZoom = target.coordinatesVerified ? 16 : 14;
      map.flyTo([target.latitude, target.longitude], targetZoom, {
        duration: 0.55,
        easeLinearity: 0.25,
        noMoveStart: true,
      });
    }
  }, [focusTrigger, selectedId, locations, map]);

  return null;
}

function ResetBoundsButton({ locations }: { locations: InventoryLocation[] }) {
  const map = useMap();
  const handleReset = () => {
    if (locations.length === 0) return;
    const bounds = L.latLngBounds(
      locations.map((l) => [l.latitude, l.longitude] as [number, number])
    );
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
  };

  return (
    <button
      type="button"
      onClick={handleReset}
      aria-label="All Sites: reset map to show every location"
      className="absolute top-3 right-3 z-[400] inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FFFFFF]/95 border border-[#B9955B]/40 text-[#541C2D] text-xs font-bold shadow-md hover:bg-[#541C2D] hover:text-white transition-colors cursor-pointer"
    >
      <RotateCcw className="w-3.5 h-3.5" />
      All Sites
    </button>
  );
}

function getDisplayPositions(locations: InventoryLocation[], zoom: number) {
  // At high zoom (>= 14), show every pin at its exact original coordinate
  if (zoom >= 14) {
    return locations.map((loc) => ({
      loc,
      lat: loc.latitude,
      lng: loc.longitude,
      separated: false,
    }));
  }

  // Group locations within a zoom-dependent degree threshold
  const threshold = zoom <= 11 ? 0.025 : 0.008;
  const radius = zoom <= 11 ? 0.022 : 0.008;
  const visited = new Set<string>();
  const results: Array<{
    loc: InventoryLocation;
    lat: number;
    lng: number;
    separated: boolean;
  }> = [];

  for (const loc of locations) {
    if (visited.has(loc.id)) continue;
    const cluster = locations.filter(
      (other) =>
        !visited.has(other.id) &&
        Math.hypot(
          other.latitude - loc.latitude,
          other.longitude - loc.longitude
        ) < threshold
    );
    cluster.forEach((c) => visited.add(c.id));

    if (cluster.length === 1) {
      results.push({
        loc,
        lat: loc.latitude,
        lng: loc.longitude,
        separated: false,
      });
    } else {
      const cx =
        cluster.reduce((s, c) => s + c.latitude, 0) / cluster.length;
      const cy =
        cluster.reduce((s, c) => s + c.longitude, 0) / cluster.length;
      cluster.forEach((c, idx) => {
        const angle = (2 * Math.PI * idx) / cluster.length - Math.PI / 2;
        results.push({
          loc: c,
          lat: cx + Math.sin(angle) * radius,
          lng: cy + Math.cos(angle) * radius,
          separated: true,
        });
      });
    }
  }
  return results;
}

function ZoomListener({ onZoomChange }: { onZoomChange: (z: number) => void }) {
  useMapEvents({
    zoomend: (e) => {
      onZoomChange(e.target.getZoom());
    },
  });
  return null;
}

export default function LeafletMapInner({
  locations,
  selectedId,
  onSelectLocation,
  focusTrigger,
  heightClass = "h-[420px] sm:h-[520px] lg:h-[calc(100vh-190px)]",
  fitMaxZoom = 11,
  showResetButton = true,
}: LeafletMapInnerProps) {
  const [zoom, setZoom] = useState(10);

  const displayMarkers = useMemo(
    () => getDisplayPositions(locations, zoom),
    [locations, zoom]
  );

  return (
    <div
      className={`relative w-full ${heightClass} rounded-3xl overflow-hidden border border-[#B9955B]/30 shadow-lg bg-[#F8F5F0]`}
    >
      <MapContainer
        center={CHENNAI_CENTER}
        zoom={10}
        minZoom={9}
        maxZoom={18}
        scrollWheelZoom={true}
        zoomControl={true}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          updateWhenZooming={false}
          updateWhenIdle={true}
          keepBuffer={2}
        />
        <ZoomListener onZoomChange={setZoom} />
        <MapController
          locations={locations}
          selectedId={selectedId}
          focusTrigger={focusTrigger}
          fitMaxZoom={fitMaxZoom}
        />
        {showResetButton && <ResetBoundsButton locations={locations} />}

        {displayMarkers.map(({ loc, lat, lng, separated }) => {
          const isSelected = loc.id === selectedId;
          return (
            <React.Fragment key={loc.id}>
              {separated && (
                <Polyline
                  positions={[
                    [loc.latitude, loc.longitude],
                    [lat, lng],
                  ]}
                  pathOptions={{
                    color: "#B9955B",
                    weight: 1.5,
                    dashArray: "3 3",
                    opacity: 0.8,
                  }}
                />
              )}
              <Marker
                position={[lat, lng]}
                icon={createPinIcon(isSelected)}
                eventHandlers={{
                  click: () => onSelectLocation(loc),
                }}
              />
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
