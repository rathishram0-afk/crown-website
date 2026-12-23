import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data/demo-data";
import { SITE_CONTACT } from "@/lib/utils";
import { AboutSection } from "@/components/home/AboutSection";
import { CrownediaStarfield } from "@/components/ui/CrownediaStarfield";

export function ProcessAndCta() {
  return (
    <>
      {/* Editorial About Section */}
      <AboutSection />

      {/* Brief to billboard */}
      <section
        id="how"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-24 flex flex-col gap-10"
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A5C2E]">
            How It Works
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#241A1E] mt-1">
            Brief to{" "}
            <span className="font-serif-accent italic font-normal text-[#541C2D]">
              billboard.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((p) => (
            <div
              key={p.n}
              className="p-7 rounded-2xl glass-card flex flex-col gap-3 hover:-translate-y-1 transition-transform"
            >
              <span className="font-display font-bold text-5xl text-[#B9955B]">
                {p.n}
              </span>
              <span className="text-lg font-bold text-[#241A1E]">{p.t}</span>
              <span className="text-sm leading-relaxed text-[#6E4E56]">
                {p.d}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Glossy Burgundy & Gold CTA Card */}
      <section
        id="ct"
        className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-16"
      >
        <div className="relative glossy-burgundy-panel rounded-3xl p-8 sm:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center text-white overflow-hidden">
          <CrownediaStarfield density="subtle" speed={34} />
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B46E]">
              Start Your Campaign
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl leading-tight">
              Let&apos;s Make Your Brand{" "}
              <span className="font-serif-accent italic font-normal text-[#D6B46E]">
                Visible.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 text-sm sm:text-base">
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 glossy-gold-btn px-6 py-3.5 rounded-full font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 glossy-glass-btn px-6 py-3.5 rounded-full font-bold"
              >
                <Mail className="w-4 h-4" />
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <span className="text-white/85">{SITE_CONTACT.phones.join(" · ")}</span>
            <span className="text-white/85">{SITE_CONTACT.emails.join(" · ")}</span>
            <span className="text-xs sm:text-sm text-white/70">
              {SITE_CONTACT.address}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
