import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FormatShowcase } from "@/components/home/FormatShowcase";
import { StatsAndLocations } from "@/components/home/StatsAndLocations";
import { ProcessAndCta } from "@/components/home/ProcessAndCta";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FormatShowcase />
      <ClientsMarquee />
      <StatsAndLocations />
      <ProcessAndCta />
    </>
  );
}
