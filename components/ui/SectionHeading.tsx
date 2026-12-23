import React from "react";
import { cn } from "@/lib/utils";
import { GoldLineReveal } from "@/components/animations/GoldLineReveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#7A5C2E]">
        {eyebrow}
      </span>
      <GoldLineReveal className={align === "center" ? "mx-auto" : ""} />
      <h1 className="font-display font-bold text-[clamp(36px,5vw,64px)] leading-[0.98] tracking-[-0.02em] text-[#241A1E]">
        {title}{" "}
        {accent && (
          <span className="font-serif-accent italic font-normal text-[#541C2D]">
            {accent}
          </span>
        )}
      </h1>
      {subtitle && (
        <p className="text-base sm:text-lg text-[#6E4E56] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
