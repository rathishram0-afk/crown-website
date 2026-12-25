"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu as MenuIcon,
  X,
  Home,
  Briefcase,
  MapPin,
  Phone,
} from "lucide-react";
import { MenuContainer, MenuItem } from "@/components/ui/fluid-menu";

export function MobileFluidMenu() {
  const router = useRouter();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="lg:hidden fixed bottom-6 right-5 z-40">
      <MenuContainer>
        <MenuItem
          aria-label="Toggle quick navigation"
          icon={
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-100 scale-100 rotate-0 [div[data-expanded=true]_&]:opacity-0 [div[data-expanded=true]_&]:scale-0 [div[data-expanded=true]_&]:rotate-180">
                <MenuIcon size={24} strokeWidth={1.75} />
              </div>
              <div className="absolute inset-0 transition-all duration-300 ease-in-out origin-center opacity-0 scale-0 -rotate-180 [div[data-expanded=true]_&]:opacity-100 [div[data-expanded=true]_&]:scale-100 [div[data-expanded=true]_&]:rotate-0">
                <X size={24} strokeWidth={1.75} />
              </div>
            </div>
          }
        />
        <MenuItem
          icon={<Home size={22} strokeWidth={1.75} />}
          onClick={() => router.push("/")}
        />
        <MenuItem
          icon={<Briefcase size={22} strokeWidth={1.75} />}
          onClick={() => router.push("/services")}
        />
        <MenuItem
          icon={<MapPin size={22} strokeWidth={1.75} />}
          onClick={() => router.push("/locations")}
        />
        <MenuItem
          icon={<Phone size={22} strokeWidth={1.75} />}
          onClick={() => router.push("/contact")}
        />
      </MenuContainer>
    </div>
  );
}
