"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader } from "@googlemaps/js-api-loader";
import { MapPin, Navigation, ArrowRight, AlertTriangle } from "lucide-react";
import { LocationItem } from "@/types/database";

interface GoogleLocationsMapProps {
  locations: LocationItem[];
  selectedId?: string | null;
  onSelectLocation?: (loc: LocationItem) => void;
  heightClass?: string;
}

export function GoogleLocationsMap({
  locations,
  selectedId,
  onSelectLocation,
  heightClass = "h-[560px] lg:h-[calc(100vh-180px)]",
}: GoogleLocationsMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any[]>([]);
  const [activeLoc, setActiveLoc] = useState<LocationItem | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (selectedId) {
      const found = locations.find((l) => l.id === selectedId);
      if (found) setActiveLoc(found);
    }
  }, [selectedId, locations]);

  useEffect(() => {
    if (!apiKey || !mapRef.current) return;

    let isMounted = true;
    const loader = new Loader({
      apiKey,
      version: "weekly",
    });

    loader
      .load()
      .then(() => {
        if (!isMounted || !mapRef.current) return;

        const center =
          locations.length > 0
            ? { lat: locations[0].latitude, lng: locations[0].longitude }
            : { lat: 13.0475, lng: 80.2206 }; // Chennai

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const g = (window as any).google;
        if (!g?.maps) return;

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new g.maps.Map(mapRef.current, {
            center,
            zoom: 12,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
          });
        }

        // Clear existing markers
        markersRef.current.forEach((m) => m.setMap(null));
        markersRef.current = [];

        locations.forEach((loc) => {
          const marker = new g.maps.Marker({
            position: { lat: loc.latitude, lng: loc.longitude },
            map: mapInstanceRef.current!,
            title: loc.name,
            icon: {
              path: g.maps.SymbolPath.CIRCLE,
              scale: loc.id === selectedId ? 12 : 9,
              fillColor: loc.availability === "Booked" ? "#111827" : "#D4A23A",
              fillOpacity: 1,
              strokeColor: "#FFFDF8",
              strokeWeight: 2.5,
            },
          });

          marker.addListener("click", () => {
            setActiveLoc(loc);
            onSelectLocation?.(loc);
            mapInstanceRef.current?.panTo({
              lat: loc.latitude,
              lng: loc.longitude,
            });
          });

          markersRef.current.push(marker);
        });
      })
      .catch((err) => {
        if (isMounted) {
          setMapError(
            err instanceof Error ? err.message : "Failed to load Google Maps"
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, [apiKey, locations, selectedId, onSelectLocation]);

  if (!apiKey || mapError) {
    return (
      <div
        className={`relative w-full ${heightClass} rounded-3xl overflow-hidden glass-card flex flex-col items-center justify-center p-8 text-center gap-4 bg-[#111827]/5`}
      >
        <div className="w-12 h-12 rounded-2xl bg-[#D4A23A]/20 text-[#A7741C] flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="max-w-md space-y-2">
          <h3 className="font-display font-bold text-lg text-[#2A1A12]">
            {mapError
              ? "Google Maps Error"
              : "Google Maps API Key Not Configured"}
          </h3>
          <p className="text-sm text-[#5C4636]">
            {mapError
              ? mapError
              : "Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file to enable the live interactive Google Map."}
          </p>
        </div>
        {locations.length > 0 && (
          <div className="w-full max-w-md pt-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A7741C] mb-2">
              {locations.length} Demo Chennai Locations Ready
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {locations.slice(0, 4).map((l) => (
                <Link
                  key={l.id}
                  href={`/locations/${l.slug}`}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/80 border border-[#2A1A12]/10 hover:border-[#D4A23A] text-[#2A1A12] font-medium"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} rounded-3xl overflow-hidden border border-white/80 shadow-lg`}
    >
      <div ref={mapRef} className="w-full h-full" />

      {/* Floating Preview Card */}
      {activeLoc && (
        <div className="absolute bottom-4 left-4 right-4 sm:left-4 sm:right-auto sm:w-[340px] glass-card bg-[#FFFDF8]/95 rounded-2xl p-4 shadow-xl z-10 flex flex-col gap-3">
          <div className="flex gap-3 items-center">
            <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0 bg-[#2A1A12]">
              <Image
                src={activeLoc.images[0]}
                alt={activeLoc.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-[#2A1A12] truncate">
                  {activeLoc.name}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    activeLoc.availability === "Booked"
                      ? "bg-[#2A1A12]/10 text-[#2A1A12]"
                      : "bg-[#D4A23A] text-[#2A1A12]"
                  }`}
                >
                  {activeLoc.availability}
                </span>
              </div>
              <p className="text-xs text-[#7A6352] flex items-center gap-1 mt-0.5 truncate">
                <MapPin className="w-3 h-3 text-[#A7741C] shrink-0" />
                {activeLoc.area} · {activeLoc.dimensions}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              href={`/locations/${activeLoc.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#D4A23A] hover:bg-[#E9C46E] text-[#2A1A12] text-xs font-bold py-2.5 px-3 rounded-xl transition-colors"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${activeLoc.latitude},${activeLoc.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 border border-[#2A1A12]/20 hover:border-[#A7741C] text-[#2A1A12] text-xs font-bold py-2.5 px-3 rounded-xl transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              Directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
