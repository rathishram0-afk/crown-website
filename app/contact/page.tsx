import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, ExternalLink, Globe } from "lucide-react";
import { SITE_CONTACT } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlossyButton } from "@/components/ui/GlossyButton";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact CROWNEDIA for outdoor advertising enquiries, rate cards, and campaign planning.",
};

export default function ContactPage() {
  const hasAddress = Boolean(SITE_CONTACT.address.trim());
  const mapsUrl = hasAddress
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        SITE_CONTACT.address
      )}`
    : "";

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 space-y-12">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Contact"
        accent="CROWNEDIA."
        subtitle="Reach out for site availability, rate cards, or custom outdoor campaign planning."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card rounded-3xl p-8 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-[#541C2D]/10 text-[#541C2D] flex items-center justify-center">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-xl text-[#241A1E]">
            Call or WhatsApp
          </h2>
          <div className="space-y-1 text-sm text-[#9C7880]">
            <p>
              <a
                href={SITE_CONTACT.telHref}
                className="hover:text-[#541C2D] font-semibold text-[#241A1E]"
              >
                {SITE_CONTACT.primaryPhone}
              </a>
            </p>
          </div>
          <a
            href={SITE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#541C2D] text-white hover:bg-[#3B1421] px-5 py-3 rounded-full text-sm font-bold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="glass-card rounded-3xl p-8 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-[#B9955B]/20 text-[#B9955B] flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h2 className="font-display font-bold text-xl text-[#241A1E]">
            Email Us
          </h2>
          <div className="space-y-1 text-sm text-[#9C7880]">
            <p>
              <a
                href={`mailto:${SITE_CONTACT.primaryEmail}`}
                className="hover:text-[#541C2D] font-semibold text-[#241A1E]"
              >
                {SITE_CONTACT.primaryEmail}
              </a>
            </p>
          </div>
          <GlossyButton href="/quote" variant="gold" className="px-5 py-3 text-sm">
            Open Quote Form
          </GlossyButton>
        </div>

        {hasAddress ? (
          <div className="glass-card rounded-3xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#541C2D]/10 text-[#541C2D] flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#241A1E]">
              Office
            </h2>
            <p className="text-sm text-[#9C7880] leading-relaxed">
              {SITE_CONTACT.address}
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#B9955B]/40 hover:border-[#541C2D] text-[#241A1E] px-5 py-3 rounded-full text-sm font-bold transition-colors"
            >
              Open in Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <div className="glass-card rounded-3xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#541C2D]/10 text-[#541C2D] flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#241A1E]">
              Official Website
            </h2>
            <p className="text-sm font-semibold text-[#241A1E]">
              <a
                href={SITE_CONTACT.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#541C2D]"
              >
                {SITE_CONTACT.website}
              </a>
            </p>
            <a
              href={SITE_CONTACT.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#B9955B]/40 hover:border-[#541C2D] text-[#241A1E] px-5 py-3 rounded-full text-sm font-bold transition-colors"
            >
              Visit Website
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
