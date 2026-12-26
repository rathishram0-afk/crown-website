"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { MapPin, Search, RotateCcw, Layers, Camera, Map as MapIcon } from "lucide-react";
import {
  CONFIRMED_LOCATIONS,
  InventoryLocation,
  LOCATION_FILTER_AREAS,
} from "@/lib/data/locations";
import { LeafletLocationsMap } from "@/components/maps/LeafletLocationsMap";
import { LocationDetailPanel } from "@/components/locations/LocationDetailPanel";
import { getLocationDisplay } from "@/lib/utils/locationDisplay";

const TOTAL_PHOTOS = CONFIRMED_LOCATIONS.reduce(
  (sum, loc) => sum + loc.photos.length,
  0
);

export default function LocationsPage() {
  const [search, setSearch] = useState("");
  const [areaFilter, setAreaFilter] = useState<string>("All Locations");
  const [selectedId, setSelectedId] = useState<string>(
    CONFIRMED_LOCATIONS[0].id
  );
  const [focusTrigger, setFocusTrigger] = useState(0);

  const filteredLocations = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CONFIRMED_LOCATIONS.filter((loc) => {
      if (areaFilter !== "All Locations" && loc.filterArea !== areaFilter) {
        return false;
      }
      const disp = getLocationDisplay(loc);
      if (
        q &&
        !disp.title.toLowerCase().includes(q) &&
        !disp.subtitle.toLowerCase().includes(q) &&
        !loc.area.toLowerCase().includes(q) &&
        !loc.locationDetail.toLowerCase().includes(q) &&
        !loc.address.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, areaFilter]);

  const selectedLocation = useMemo(
    () =>
      filteredLocations.find((l) => l.id === selectedId) ||
      CONFIRMED_LOCATIONS.find((l) => l.id === selectedId) ||
      filteredLocations[0] ||
      null,
    [filteredLocations, selectedId]
  );

  const areaCounts = useMemo(() => {
    const counts: Record<string, number> = {
      "All Locations": CONFIRMED_LOCATIONS.length,
    };
    CONFIRMED_LOCATIONS.forEach((loc) => {
      counts[loc.filterArea] = (counts[loc.filterArea] || 0) + 1;
    });
    return counts;
  }, []);

  const handleSelect = (loc: InventoryLocation) => {
    setSelectedId(loc.id);
    setFocusTrigger((n) => n + 1);
  };

  const resetFilters = () => {
    setSearch("");
    setAreaFilter("All Locations");
    setSelectedId(CONFIRMED_LOCATIONS[0].id);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Mobile Burgundy Hero Header (matches Reference 1) */}
      <div className="lg:hidden bg-gradient-to-b from-[#3B1421] to-[#541C2D] text-white px-4 pt-6 pb-4 space-y-4">
        <div>
          <h1 className="font-display font-bold text-3xl leading-tight">
            Our{" "}
            <span className="font-serif-accent italic font-normal text-[#D6B46E]">
              Locations
            </span>
          </h1>
          <p className="text-xs text-white/80 mt-1">
            Premium outdoor advertising sites across Chennai &amp; key growth
            corridors.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-white/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search location, area or landmark..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/10 border border-[#D6B46E]/30 text-base text-white placeholder:text-white/55 focus:outline-none focus:border-[#D6B46E]"
          />
        </div>

        <div className="-mx-4 px-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LOCATION_FILTER_AREAS.map((area) => {
            const active = area === areaFilter;
            const label =
              area === "All Locations"
                ? `All Sites (${areaCounts[area] || 0})`
                : `${area.split(" / ")[0]} (${areaCounts[area] || 0})`;
            return (
              <button
                key={area}
                type="button"
                onClick={() => setAreaFilter(area)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#D6B46E] text-[#241A1E] border-[#D6B46E]"
                    : "bg-white/10 text-white/90 border-white/20"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Top Header & Stats Strip (matches Reference 2) */}
      <div className="hidden lg:block max-w-[1480px] mx-auto px-8 pt-8 pb-5 space-y-5">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5C2E]">
                Our Inventory
              </span>
              <h1 className="font-display font-bold text-4xl text-[#241A1E]">
                Outdoor Advertising Locations
              </h1>
            </div>
            <div className="h-10 w-px bg-[#B9955B]/35" />
            <p className="text-sm text-[#6E4E56] max-w-[260px] leading-snug">
              Prime outdoor media sites across Chennai and key growth corridors.
            </p>
          </div>

          <div className="flex items-center gap-7">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#B9955B]" />
              <div>
                <span className="block font-display font-bold text-xl leading-none text-[#241A1E]">
                  {String(CONFIRMED_LOCATIONS.length).padStart(2, "0")}
                </span>
                <span className="text-[11px] text-[#6E4E56]">Locations</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Camera className="w-5 h-5 text-[#B9955B]" />
              <div>
                <span className="block font-display font-bold text-xl leading-none text-[#241A1E]">
                  {TOTAL_PHOTOS}
                </span>
                <span className="text-[11px] text-[#6E4E56]">Site Photos</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <MapIcon className="w-5 h-5 text-[#B9955B]" />
              <div>
                <span className="block font-display font-bold text-xl leading-none text-[#241A1E]">
                  6+
                </span>
                <span className="text-[11px] text-[#6E4E56]">Key Areas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Filter Bar */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-[#9C7880] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search location, area or landmark..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#B9955B]/30 text-sm text-[#241A1E] focus:outline-none focus:border-[#541C2D]"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap flex-1">
            {LOCATION_FILTER_AREAS.map((area) => {
              const active = area === areaFilter;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setAreaFilter(area)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#541C2D] text-white border-[#541C2D]"
                      : "bg-white text-[#241A1E] border-[#B9955B]/30 hover:border-[#541C2D]"
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#541C2D] hover:text-[#7A5C2E] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* DESKTOP 3-COLUMN LAYOUT (Reference 2) */}
      <div className="hidden lg:grid max-w-[1480px] mx-auto px-8 pb-10 grid-cols-12 gap-5 items-start">
        {/* LEFT: Location Inventory List */}
        <div className="col-span-3 space-y-2.5 max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="font-display font-bold text-sm text-[#241A1E]">
              Locations ({filteredLocations.length})
            </span>
            <Layers className="w-4 h-4 text-[#B9955B]" />
          </div>
          {filteredLocations.map((loc) => {
            const isSelected = loc.id === selectedLocation?.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleSelect(loc)}
                className={`w-full text-left p-2.5 rounded-2xl border transition-all flex gap-3 items-center cursor-pointer ${
                  isSelected
                    ? "bg-white border-[#541C2D] ring-2 ring-[#D6B46E]/50 shadow-md"
                    : "bg-white/80 border-[#B9955B]/20 hover:border-[#B9955B]/60"
                }`}
              >
                <div className="relative w-16 h-14 rounded-xl overflow-hidden shrink-0 bg-[#281018]">
                  <Image
                    src={loc.photos[0]}
                    alt={getLocationDisplay(loc).title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  {(() => {
                    const disp = getLocationDisplay(loc);
                    return (
                      <>
                        <div className="flex items-start justify-between gap-1">
                          <h2 className="font-bold text-xs text-[#241A1E] line-clamp-2 leading-tight">
                            {disp.title}
                          </h2>
                        </div>
                        <p className="text-[11px] text-[#6E4E56] truncate mt-0.5">
                          {disp.subtitle}
                        </p>
                      </>
                    );
                  })()}
                  <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6B46E]/25 text-[#541C2D]">
                    {loc.dimensions}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* CENTER: Selected Location Details Panel */}
        <div className="col-span-5">
          {selectedLocation ? (
            <LocationDetailPanel
              location={selectedLocation}
              onFocusMap={() => setFocusTrigger((n) => n + 1)}
            />
          ) : (
            <div className="glass-card rounded-3xl p-10 text-center text-sm text-[#6E4E56]">
              Select a location from the list or map to inspect its details.
            </div>
          )}
        </div>

        {/* RIGHT: Interactive Leaflet Map */}
        <div className="col-span-4 sticky top-24">
          <LeafletLocationsMap
            locations={filteredLocations}
            selectedId={selectedLocation?.id || null}
            onSelectLocation={handleSelect}
            focusTrigger={focusTrigger}
            heightClass="h-[calc(100vh-220px)] min-h-[520px]"
          />
        </div>
      </div>

      {/* MOBILE STACKED LAYOUT (Reference 1) */}
      <div className="lg:hidden space-y-0">
        {/* Swipeable site list: pins overlap on a phone-sized map, so sites need another way in */}
        <div className="flex gap-2.5 overflow-x-auto snap-x scroll-px-3 px-3 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filteredLocations.map((loc) => {
            const disp = getLocationDisplay(loc);
            const isSelected = loc.id === selectedLocation?.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => handleSelect(loc)}
                aria-pressed={isSelected}
                className={`w-[232px] shrink-0 snap-start text-left p-2 rounded-2xl border flex gap-2.5 items-center ${
                  isSelected
                    ? "bg-white border-[#541C2D] ring-2 ring-[#D6B46E]/50"
                    : "bg-white/80 border-[#B9955B]/25"
                }`}
              >
                <span className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-[#281018]">
                  <Image
                    src={loc.photos[0]}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-xs text-[#241A1E] leading-tight line-clamp-2">
                    {disp.title}
                  </span>
                  <span className="block text-[11px] text-[#6E4E56] truncate mt-0.5">
                    {disp.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="px-3 pt-3">
          <LeafletLocationsMap
            locations={filteredLocations}
            selectedId={selectedLocation?.id || null}
            onSelectLocation={handleSelect}
            focusTrigger={focusTrigger}
            heightClass="h-[310px]"
          />
        </div>

        {/* Bottom Sheet Detail Panel */}
        {selectedLocation && (
          <div className="-mt-4 relative z-20 rounded-t-3xl bg-[#F8F5F0] pt-2 px-3 pb-8 shadow-[0_-8px_30px_rgba(40,16,24,0.18)]">
            <div className="w-10 h-1 rounded-full bg-[#B9955B]/50 mx-auto mb-3" />
            <LocationDetailPanel
              location={selectedLocation}
              onFocusMap={() => setFocusTrigger((n) => n + 1)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
