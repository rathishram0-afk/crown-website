import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import {
  CONFIRMED_LOCATIONS,
  InventoryLocation,
} from "@/lib/data/locations";
import {
  getLocationDisplay,
  getLocationQuoteHref,
} from "@/lib/utils/locationDisplay";
import { SITE_CONTACT } from "@/lib/utils";
import { LocationSiteMap } from "@/components/locations/LocationSiteMap";

// Only the 18 confirmed sites exist; any other slug is a static 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CONFIRMED_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

function findLocation(slug: string) {
  return CONFIRMED_LOCATIONS.find((l) => l.slug === slug);
}

function availabilityLabel(availability?: string) {
  if (!availability) return null;
  return availability.toLowerCase() === "immediate"
    ? "Available now"
    : `Available from ${availability}`;
}

function sqFt(loc: InventoryLocation) {
  return loc.widthFt && loc.heightFt
    ? `${(loc.widthFt * loc.heightFt).toLocaleString("en-IN")} Sq.Ft`
    : null;
}

/** The three other confirmed sites closest to this one, for internal linking. */
function nearestSites(loc: InventoryLocation, count = 3) {
  return CONFIRMED_LOCATIONS.filter((l) => l.id !== loc.id)
    .map((l) => ({
      l,
      d: Math.hypot(l.latitude - loc.latitude, l.longitude - loc.longitude),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map(({ l }) => l);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = findLocation(slug);
  if (!loc) return {};

  const disp = getLocationDisplay(loc);
  const title = `${disp.title} — ${loc.mediaType ?? "Hoarding"} ${loc.dimensions}`;
  const description = [
    `${loc.mediaType ?? "Hoarding"} in ${loc.area}`,
    disp.subtitle,
    loc.dimensions,
    loc.lighting,
    availabilityLabel(loc.availability),
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    title,
    description,
    openGraph: {
      title: `${title} | CROWNEDIA`,
      description,
      images: loc.photos[0] ? [{ url: loc.photos[0] }] : undefined,
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = findLocation(slug);
  if (!location) notFound();

  const disp = getLocationDisplay(location);
  const available = availabilityLabel(location.availability);
  const isImmediate = location.availability?.toLowerCase() === "immediate";
  const totalArea = sqFt(location);
  const enquireHref = getLocationQuoteHref(location);
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
  const nearby = nearestSites(location);

  const specs: { label: string; value: string }[] = [
    { label: "Media Type", value: location.mediaType ?? "Hoarding" },
    { label: "Dimensions", value: location.dimensions },
    ...(totalArea ? [{ label: "Total Area", value: totalArea }] : []),
    ...(location.lighting ? [{ label: "Lighting", value: location.lighting }] : []),
    ...(location.sides ? [{ label: "Sides", value: location.sides }] : []),
    ...(location.landmark ? [{ label: "Landmark", value: location.landmark }] : []),
    ...(location.direction ? [{ label: "Facing", value: location.direction }] : []),
  ];

  return (
    <div>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 pt-6 sm:pt-10 lg:pt-12 space-y-8 sm:space-y-12">
        <Link
          href="/locations"
          className="inline-flex items-center gap-2 py-2 text-sm font-bold text-[#541C2D] hover:text-[#7A5C2E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          All locations
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Photos: swipeable strip on mobile, hero + thumbnails on desktop (CSS only, no JS) */}
          <section aria-label="Site photos" className="lg:col-span-7 min-w-0">
            <ul data-gallery className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-4 sm:scroll-px-0 lg:grid lg:grid-cols-3 lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {location.photos.map((src, idx) => (
                <li
                  key={src}
                  className={`relative shrink-0 snap-start overflow-hidden rounded-2xl sm:rounded-3xl bg-[#281018] border border-[#B9955B]/25 ${
                    location.photos.length > 1 ? "w-[86%] sm:w-[70%]" : "w-full"
                  } lg:w-auto ${
                    idx === 0
                      ? "aspect-[4/3] lg:col-span-3 lg:aspect-[16/10]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${disp.title} ${location.mediaType ?? "hoarding"} — photo ${idx + 1} of ${location.photos.length}`}
                    fill
                    priority={idx === 0}
                    sizes={
                      idx === 0
                        ? "(max-width: 640px) 86vw, (max-width: 1024px) 70vw, 56vw"
                        : "(max-width: 640px) 86vw, (max-width: 1024px) 70vw, 18vw"
                    }
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
            {location.photos.length > 1 && (
              <p className="mt-2 text-xs text-[#6E4E56] lg:hidden">
                Swipe for all {location.photos.length} photos
              </p>
            )}
          </section>

          {/* Site details */}
          <section className="lg:col-span-5 min-w-0 space-y-6">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-[#541C2D]/10 text-[#541C2D] text-xs font-bold uppercase tracking-wider">
                {location.mediaType ?? "Hoarding"}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#541C2D]/10 text-[#541C2D] text-xs font-bold uppercase tracking-wider">
                {location.area}
              </span>
              {available && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    isImmediate
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-[#D6B46E]/30 text-[#5A4019]"
                  }`}
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  {available}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.01em] text-[#241A1E] break-words [text-wrap:balance]">
                {disp.title}
              </h1>
              {disp.subtitle && (
                <p className="text-sm sm:text-base font-semibold text-[#7A5C2E]">
                  {disp.subtitle}
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#241A1E]/80 flex items-start gap-2 leading-relaxed">
              <MapPin className="w-5 h-5 text-[#541C2D] shrink-0 mt-0.5" />
              <span>{location.address}</span>
            </p>

            {location.costPerMonth && (
              <div className="glossy-burgundy-panel rounded-2xl p-5 text-white">
                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#D6B46E]">
                  Monthly rate
                </span>
                <span className="block font-display font-bold text-3xl sm:text-4xl mt-1">
                  {location.costPerMonth}
                </span>
                {location.costWithGstPerMonth && (
                  <span className="block text-sm text-white/75 mt-1">
                    {location.costWithGstPerMonth} per month incl. 18% GST
                  </span>
                )}
              </div>
            )}

            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
              {specs.map((s) => (
                <div
                  key={s.label}
                  className={`glass-card rounded-xl p-3.5 min-w-0 ${
                    s.label === "Landmark" || s.label === "Facing"
                      ? "col-span-2 sm:col-span-3 lg:col-span-2"
                      : ""
                  }`}
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[#6E4E56]">
                    {s.label}
                  </dt>
                  <dd className="text-sm font-bold text-[#241A1E] break-words">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Desktop / tablet CTAs (mobile uses the sticky bar below) */}
            <div className="hidden sm:flex flex-wrap gap-3 pt-2">
              <Link
                href={enquireHref}
                className="inline-flex items-center gap-2 glossy-gold-btn px-7 py-4 rounded-full font-bold text-base"
              >
                Enquire Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#241A1E]/25 hover:border-[#541C2D] text-[#241A1E] px-7 py-4 rounded-full font-bold text-base transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </section>
        </div>

        {/* Map */}
        <section aria-labelledby="site-map-heading" className="space-y-3">
          <div className="flex items-end justify-between gap-4">
            <h2
              id="site-map-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#241A1E]"
            >
              On the map
            </h2>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center gap-1.5 py-2 text-sm font-bold text-[#541C2D]"
            >
              <Navigation className="w-4 h-4" />
              Directions
            </a>
          </div>
          <LocationSiteMap location={location} />
        </section>

        {/* Nearby sites */}
        {nearby.length > 0 && (
          <section aria-labelledby="nearby-heading" className="space-y-4 pb-12 sm:pb-16">
            <h2
              id="nearby-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-[#241A1E]"
            >
              Nearby sites
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {nearby.map((n) => {
                const nd = getLocationDisplay(n);
                return (
                  <li key={n.id}>
                    <Link
                      href={`/locations/${n.slug}`}
                      className="group flex sm:block gap-4 glass-card rounded-2xl sm:rounded-3xl overflow-hidden p-2.5 sm:p-0 hover:-translate-y-1 transition-transform"
                    >
                      <div className="relative w-28 sm:w-full shrink-0 aspect-[4/3] rounded-xl sm:rounded-none overflow-hidden bg-[#281018]">
                        {n.photos[0] && (
                          <Image
                            src={n.photos[0]}
                            alt={`${nd.title} hoarding`}
                            fill
                            sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="min-w-0 py-1 sm:p-5 space-y-1">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#7A5C2E]">
                          {n.area}
                        </span>
                        <span className="block font-bold text-[#241A1E] leading-snug line-clamp-2">
                          {nd.title}
                        </span>
                        <span className="block text-xs text-[#6E4E56]">
                          {n.dimensions}
                          {n.costPerMonth ? ` · ${n.costPerMonth}/mo` : ""}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>

      {/* Sticky mobile action bar */}
      <div data-sticky-cta className="sm:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#F8F5F0]/95 backdrop-blur-md border-t border-[#B9955B]/30 shadow-[0_-8px_24px_rgba(40,16,24,0.08)]">
        <div className="flex gap-2.5">
          <a
            href={SITE_CONTACT.telHref}
            aria-label={`Call CROWNEDIA on ${SITE_CONTACT.primaryPhone}`}
            className="inline-flex items-center justify-center w-12 h-12 shrink-0 rounded-full border border-[#541C2D]/30 text-[#541C2D]"
          >
            <Phone className="w-5 h-5" />
          </a>
          <Link
            href={enquireHref}
            className="flex-1 inline-flex items-center justify-center gap-2 glossy-gold-btn h-12 rounded-full font-bold text-base"
          >
            Enquire about this site
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
