import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Navigation } from "lucide-react";
import { DEMO_LOCATIONS } from "@/lib/data/demo-data";
import { GoogleLocationsMap } from "@/components/maps/GoogleLocationsMap";

export function generateStaticParams() {
  return DEMO_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = DEMO_LOCATIONS.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 space-y-12">
      <Link
        href="/locations"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#541C2D] hover:text-[#B9955B] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to all locations
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-white/80 shadow-lg bg-[#2A1A12]">
            <Image
              src={location.images[0]}
              alt={location.name}
              fill
              className="object-cover"
              priority
            />
            {location.is_demo && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#111827]/85 text-[#FFFDF8] text-xs font-bold uppercase tracking-wider">
                Demo Site
              </span>
            )}
          </div>

          {/* Interactive Mini Map */}
          <GoogleLocationsMap
            locations={[location]}
            selectedId={location.id}
            heightClass="h-[280px]"
          />
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="px-3.5 py-1 rounded-full bg-[#541C2D]/10 text-[#541C2D] text-xs font-bold uppercase tracking-wider">
              {location.format}
            </span>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                location.availability === "Booked"
                  ? "bg-[#241A1E]/10 text-[#241A1E]"
                  : "bg-[#D6B46E] text-[#241A1E]"
              }`}
            >
              {location.availability}
            </span>
          </div>

          <h1 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-[-0.02em] text-[#2A1A12]">
            {location.name}
          </h1>

          <p className="text-sm sm:text-base text-[#7A6352] flex items-start gap-2">
            <MapPin className="w-5 h-5 text-[#A7741C] shrink-0 mt-0.5" />
            <span>{location.address}</span>
          </p>

          <p className="text-base text-[#5C4636] leading-relaxed">
            {location.description}
          </p>

          {/* Specs Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card rounded-2xl p-4">
              <span className="block text-[11px] font-bold tracking-[0.12em] text-[#A7741C]">
                DIMENSIONS
              </span>
              <span className="text-sm font-bold text-[#2A1A12]">
                {location.dimensions}
              </span>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <span className="block text-[11px] font-bold tracking-[0.12em] text-[#A7741C]">
                LIGHTING
              </span>
              <span className="text-sm font-bold text-[#2A1A12]">
                {location.lighting}
              </span>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <span className="block text-[11px] font-bold tracking-[0.12em] text-[#A7741C]">
                AREA
              </span>
              <span className="text-sm font-bold text-[#2A1A12]">
                {location.area}
              </span>
            </div>
          </div>

          {/* Nearby Landmarks */}
          <div className="space-y-2">
            <h2 className="font-display font-bold text-xs uppercase tracking-wider text-[#A7741C]">
              Nearby Landmarks
            </h2>
            <div className="flex flex-wrap gap-2">
              {location.nearby_landmarks.map((lm) => (
                <span
                  key={lm}
                  className="px-3.5 py-1.5 rounded-full glass-card text-xs font-semibold text-[#2A1A12]"
                >
                  {lm}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href={`/quote?location=${encodeURIComponent(location.name)}`}
              className="inline-flex items-center gap-2 glossy-gold-btn px-7 py-4 rounded-full font-bold text-base"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#2A1A12]/25 hover:border-[#A7741C] text-[#2A1A12] px-7 py-4 rounded-full font-bold text-base transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
