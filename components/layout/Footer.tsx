"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE_CONTACT } from "@/lib/utils";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[#2A1A12]/10 bg-[#F7F5F0]/80 mt-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4A23A] flex items-center justify-center">
              <svg width="22" height="17" viewBox="0 0 36 28" fill="#FFFDF8" aria-hidden="true">
                <path d="M3 10l7 6 8-12 8 12 7-6-3 15H6z" />
                <circle cx="3" cy="7" r="2.6" />
                <circle cx="18" cy="2.6" r="2.6" />
                <circle cx="33" cy="7" r="2.6" />
              </svg>
            </div>
            <span className="font-display font-extrabold text-lg tracking-[0.08em] text-[#2A1A12]">
              CROWNEDIA
            </span>
          </div>
          <p className="text-sm text-[#5C4636] leading-relaxed">
            YOUR BRAND. EVERYWHERE. Full-service outdoor advertising, hoarding media, LED screens, and structural fabrication across Chennai.
          </p>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#A7741C] mb-4">
            Navigation
          </h3>
          <ul className="space-y-1 text-sm text-[#5C4636]">
            <li><Link href="/services" className="inline-block py-1.5 hover:text-[#A7741C]">Advertising Services</Link></li>
            <li><Link href="/locations" className="inline-block py-1.5 hover:text-[#A7741C]">Find a Location</Link></li>
            <li><Link href="/portfolio" className="inline-block py-1.5 hover:text-[#A7741C]">Our Work & Portfolio</Link></li>
            <li><Link href="/clients" className="inline-block py-1.5 hover:text-[#A7741C]">Our Clients</Link></li>
            <li><Link href="/about" className="inline-block py-1.5 hover:text-[#A7741C]">About CROWNEDIA</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#A7741C] mb-4">
            Enquiries
          </h3>
          <ul className="space-y-2.5 text-sm text-[#5C4636]">
            <li><Link href="/quote" className="hover:text-[#A7741C]">Get a Campaign Quote</Link></li>
            <li><Link href="/contact" className="hover:text-[#A7741C]">Contact Us</Link></li>
            <li><Link href="/admin" className="hover:text-[#A7741C]">Admin Dashboard</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-[#5C4636]">
          <h3 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-[#A7741C] mb-4">
            Contact Details
          </h3>
          {SITE_CONTACT.address && (
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#A7741C] shrink-0 mt-0.5" />
              <span>{SITE_CONTACT.address}</span>
            </p>
          )}
          <p className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#A7741C] shrink-0" />
            <a href={SITE_CONTACT.telHref} className="hover:text-[#A7741C]">
              {SITE_CONTACT.primaryPhone}
            </a>
          </p>
          <p className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#A7741C] shrink-0" />
            <a href={`mailto:${SITE_CONTACT.primaryEmail}`} className="hover:text-[#A7741C]">
              {SITE_CONTACT.primaryEmail}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-[#2A1A12]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8E7866]">
          <span className="font-display font-bold tracking-[0.06em] text-[#2A1A12]">
            CROWNEDIA © {new Date().getFullYear()}
          </span>
          <a
            href={SITE_CONTACT.website}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#A7741C] transition-colors"
          >
            {SITE_CONTACT.website}
          </a>
        </div>
      </div>
    </footer>
  );
}
