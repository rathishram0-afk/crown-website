import type { Metadata } from "next";
import Image from "next/image";
import { Users, Layers, MapPin, CalendarCheck } from "lucide-react";
import { CLIENT_LOGOS } from "@/lib/data/clients";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Brands that trust CROWNEDIA to take their message further across Chennai.",
};

const STATS = [
  { icon: Users, value: "23+", label: "Trusted Clients" },
  { icon: Layers, value: "All", label: "Advertising Services" },
  { icon: MapPin, value: "18+", label: "Prime Locations" },
  { icon: CalendarCheck, value: "100+", label: "Campaigns Executed" },
];

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-[#F8F5F0]">
      {/* Royal Burgundy Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#281018] via-[#541C2D] to-[#3B1421] text-white">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <Image
            src="/images/about/about-crownedia-billboard.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-right"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#281018] via-[#541C2D]/90 to-[#3B1421]/60 pointer-events-none" />

        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20">
          <span className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#D6B46E] mb-3">
            Our Clients
          </span>
          <h1 className="font-serif-accent italic font-normal text-3xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-2xl">
            Brands that trust{" "}
            <span className="font-display not-italic font-extrabold uppercase tracking-tight text-[#D6B46E]">
              CROWNEDIA
            </span>{" "}
            to take their message further.
          </h1>
        </div>
      </section>

      {/* Client Logo Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.id}
              style={
                client.cardBg ? { backgroundColor: client.cardBg } : undefined
              }
              className={`group relative h-28 sm:h-32 lg:h-36 rounded-2xl border p-4 sm:p-5 flex items-center justify-center transition-all duration-300 shadow-[0_4px_20px_rgba(40,16,24,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(84,28,45,0.12)] hover:border-[#D6B46E] ${
                client.cardBg
                  ? "border-transparent"
                  : "bg-white border-[#B9955B]/20"
              }`}
            >
              <div className="relative w-full h-full">
                <Image
                  src={client.image}
                  alt={client.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Royal Burgundy Stats Strip */}
      <section className="bg-gradient-to-r from-[#281018] via-[#541C2D] to-[#281018] text-white border-t border-[#D6B46E]/25">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <Icon className="w-5 h-5 text-[#D6B46E]" />
              <span className="font-display font-bold text-2xl sm:text-3xl leading-none text-white">
                {value}
              </span>
              <span className="text-xs text-white/75 tracking-wide">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
