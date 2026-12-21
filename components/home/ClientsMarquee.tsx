"use client";

import React from "react";
import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/data/clients";

export function ClientsMarquee() {
  // Duplicate once internally solely for seamless infinite loop
  const track = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      className="bg-[#F8F5F0] py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 text-center space-y-2.5 mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B9955B]">
          OUR CLIENTS
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#241A1E]">
          Brands That Trust CROWNEDIA
        </h2>
        <p className="text-sm sm:text-base text-[#9C7880] max-w-xl mx-auto">
          Building visibility and lasting impressions for brands across Chennai.
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#F8F5F0] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#F8F5F0] to-transparent z-10" />

        <div className="flex w-max items-center gap-4 sm:gap-5 animate-marquee-ltr">
          {track.map((client, idx) => {
            const isClone = idx >= CLIENT_LOGOS.length;
            return (
              <div
                key={`${client.id}-${idx}`}
                aria-hidden={isClone || undefined}
                style={
                  client.cardBg ? { backgroundColor: client.cardBg } : undefined
                }
                className={`shrink-0 w-44 sm:w-52 h-24 sm:h-28 rounded-2xl border p-4 flex items-center justify-center shadow-[0_4px_20px_rgba(40,16,24,0.05)] ${
                  client.cardBg
                    ? "border-transparent"
                    : "bg-white border-[#B9955B]/20"
                }`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={client.image}
                    alt={isClone ? "" : client.name}
                    fill
                    sizes="208px"
                    className="object-contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
