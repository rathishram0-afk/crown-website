"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { DEMO_SERVICES } from "@/lib/data/demo-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

export default function ServicesPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsapRegistered();
    if (prefersReducedMotion()) return;

    const isMobile = window.innerWidth < 768;
    const ctx = gsap.context(() => {
      gsap.from(".srv-card-item", {
        y: isMobile ? 20 : 35,
        opacity: 0,
        duration: isMobile ? 0.5 : 0.75,
        stagger: isMobile ? 0.08 : 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".srv-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={gridRef}
      className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 space-y-12"
    >
      <SectionHeading
        eyebrow="7 Official Advertising Services"
        title="Advertising"
        accent="services."
        subtitle="Explore CROWNEDIA's complete outdoor advertising catalogue across Chennai."
      />

      {/* 7-Card Responsive Grid */}
      <div className="srv-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEMO_SERVICES.map((srv, idx) => (
          <div key={srv.id} className="srv-card-item">
            <ServiceCard service={srv} priority={idx < 3} />
          </div>
        ))}
      </div>
    </div>
  );
}
