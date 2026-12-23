import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Service } from "@/types/database";
import { ServiceImagePlaceholder } from "@/components/services/ServiceImagePlaceholder";

interface ServiceCardProps {
  service: Service;
  priority?: boolean;
}

export function ServiceCard({ service, priority = false }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="relative glass-card rounded-3xl overflow-hidden flex flex-col border border-[#B9955B]/25 hover:border-[#D6B46E]/80 hover:-translate-y-1.5 active:scale-[0.985] transition-all duration-500 ease-out group"
    >
      {/* Champagne Gold Hover Light Sweep */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 -translate-x-full group-hover:translate-x-[220%] transition-transform duration-700 ease-out pointer-events-none z-20"
        style={{
          background:
            "linear-gradient(115deg, transparent 25%, rgba(214, 180, 110, 0.24) 50%, transparent 75%)",
        }}
      />
      <div className="relative h-52 w-full bg-[#281018] overflow-hidden">
        <ServiceImagePlaceholder
          src={service.main_image}
          alt={`${service.title} example`}
          title={service.title}
          priority={priority}
          className="group-hover:scale-[1.04] transition-transform duration-500 ease-out"
        />
        {/* Subtle dark burgundy hover overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#541C2D]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />
        <span className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-[#F8F5F0]/95 text-[#541C2D] text-xs font-bold shadow-sm">
          {service.category}
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <h2 className="font-display font-bold text-xl text-[#241A1E]">
            {service.title}
          </h2>
          <p className="text-sm text-[#6E4E56] leading-relaxed">
            {service.short_description}
          </p>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[#B9955B]/20">
          <span className="text-xs font-bold text-[#541C2D] uppercase tracking-wider group-hover:-translate-y-0.5 transition-transform duration-300">
            Explore Service
          </span>
          <span className="w-8 h-8 rounded-full bg-[#541C2D] text-white flex items-center justify-center group-hover:bg-[#D6B46E] group-hover:text-[#241A1E] transition-colors duration-300">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </div>
      </div>
    </Link>
  );
}
