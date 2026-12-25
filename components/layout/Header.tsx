"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 glossy-nav">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 px-5 sm:px-8 lg:px-14 py-3.5">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
          <Image
            src="/images/brand/crownedia-crown.png"
            alt="CROWNEDIA Crown"
            width={52}
            height={46}
            priority
            className="block w-10 h-9 sm:w-12 sm:h-11 lg:w-[52px] lg:h-[46px] object-contain object-center shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-[0.12em] text-[#FFFFFF] leading-none">
              CROWNEDIA
            </span>
            <span className="text-[9px] font-semibold tracking-[0.2em] text-[#D6B46E] uppercase mt-1">
              Outdoor Advertising &amp; Media
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 rounded-full whitespace-nowrap transition-all",
                  active
                    ? "text-[#D6B46E] bg-white/10 border border-[#D6B46E]/30"
                    : "text-white/85 hover:text-[#D6B46E] hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center gap-2 glossy-gold-btn px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2.5 rounded-full bg-white/10 border border-[#D6B46E]/30 text-white cursor-pointer"
          >
            <span className="relative block w-5 h-5">
              <Menu
                className={cn(
                  "absolute inset-0 w-5 h-5 transition-all duration-300 ease-in-out origin-center",
                  mobileOpen
                    ? "opacity-0 scale-0 rotate-180"
                    : "opacity-100 scale-100 rotate-0"
                )}
              />
              <X
                className={cn(
                  "absolute inset-0 w-5 h-5 transition-all duration-300 ease-in-out origin-center",
                  mobileOpen
                    ? "opacity-100 scale-100 rotate-0"
                    : "opacity-0 scale-0 -rotate-180"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D6B46E]/20 bg-[#281018]/98 backdrop-blur-xl px-5 py-5 space-y-1.5">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-xl font-semibold text-sm transition-colors",
                  active
                    ? "bg-[#D6B46E]/20 text-[#D6B46E]"
                    : "text-white/90 hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/quote"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full glossy-gold-btn px-5 py-3 rounded-full font-bold text-sm mt-3"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
