"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  SparkleShimmerButton,
  type SparkleShimmerPreset,
} from "@/components/ui/sparkle-shimmer-button";

interface GlossyButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "gold" | "glass" | "burgundy";
  className?: string;
  children: React.ReactNode;
}

export function GlossyButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "gold",
  className,
  children,
}: GlossyButtonProps) {
  const router = useRouter();
  const preset: SparkleShimmerPreset =
    variant === "burgundy" ? "burgundy" : variant === "glass" ? "obsidian" : "champagne";

  return (
    <SparkleShimmerButton
      type={type}
      disabled={disabled}
      preset={preset}
      className={className}
      onClick={() => {
        onClick?.();
        if (href) router.push(href);
      }}
    >
      {children}
    </SparkleShimmerButton>
  );
}
