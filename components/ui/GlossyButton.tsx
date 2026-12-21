import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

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
  const variantClasses =
    variant === "gold"
      ? "glossy-gold-btn"
      : variant === "burgundy"
      ? "bg-[#541C2D] hover:bg-[#3B1421] text-white border border-[#D6B46E]/30 shadow-md"
      : "glossy-glass-btn";

  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all cursor-pointer disabled:opacity-60",
    variantClasses,
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
