import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Eye, Target, ShieldCheck } from "lucide-react";
import { GlossyButton } from "@/components/ui/GlossyButton";
import { AboutSection } from "@/components/home/AboutSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about CROWNEDIA — a full-service outdoor advertising and media solutions company in Chennai, Tamil Nadu.",
};

const CAPABILITIES = [
  "Prime roadside hoardings & elevated highway unipoles",
  "High-brightness 24/7 digital LED screen networks",
  "In-house MS steel structural fabrication & crane erection",
  "High-DPI flex, vinyl & backlit printing with on-site fixing",
  "Transit media: bus branding, bus backs, auto tops & mobile vans",
  "Retail shop branding, dealer boards & event activations",
];

export default function AboutPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-0 sm:px-8 lg:px-14 pt-0 pb-14 lg:py-14 space-y-20">
      <AboutSection />

      {/* Vision & Mission */}
      <section className="px-5 sm:px-0 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-8 sm:p-10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#541C2D]/10 flex items-center justify-center text-[#541C2D]">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-2xl text-[#241A1E]">
            Our Vision
          </h2>
          <p className="text-base leading-relaxed text-[#6E4E56]">
            To be Chennai&apos;s most trusted outdoor media partner — known for
            prime, high-impact locations, transparent site availability, and
            dependable campaign execution from brief to billboard.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-8 sm:p-10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#B9955B]/20 flex items-center justify-center text-[#B9955B]">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-2xl text-[#241A1E]">
            Our Mission
          </h2>
          <p className="text-base leading-relaxed text-[#6E4E56]">
            To deliver measurable street-level visibility for brands of every
            size by combining strategic location planning, in-house steel
            fabrication, crisp large-format printing, and responsive on-ground
            support.
          </p>
        </div>
      </section>

      {/* Capabilities & Why Choose Us */}
      <section className="px-5 sm:px-0 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#241A1E]">
            Advertising{" "}
            <span className="font-serif-accent italic font-normal text-[#541C2D]">
              capabilities.
            </span>
          </h2>
          <ul className="space-y-3.5">
            {CAPABILITIES.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-3 text-base text-[#241A1E]/85"
              >
                <CheckCircle2 className="w-5 h-5 text-[#B9955B] shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glossy-burgundy-panel text-white rounded-3xl p-8 sm:p-10 space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#D6B46E]/20 flex items-center justify-center text-[#D6B46E]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl">
            Why businesses choose CROWNEDIA
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed">
            One dedicated team handles your entire outdoor campaign — no
            fragmented vendors for fabrication, printing, or mounting. We
            provide photographic proof of installation and monitor your sites
            throughout the campaign duration.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <GlossyButton href="/locations" variant="gold">
              Explore Locations
              <ArrowRight className="w-4 h-4" />
            </GlossyButton>
            <GlossyButton href="/quote" variant="glass">
              Request a Quote
            </GlossyButton>
          </div>
        </div>
      </section>
    </div>
  );
}
