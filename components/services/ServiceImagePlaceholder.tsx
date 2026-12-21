"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ServiceImagePlaceholderProps {
  src: string;
  alt: string;
  title: string;
  priority?: boolean;
  className?: string;
}

export function ServiceImagePlaceholder({
  src,
  alt,
  title,
  priority = false,
  className = "",
}: ServiceImagePlaceholderProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#541C2D] via-[#3B1421] to-[#281018] text-white ${className}`}
      >
        <div className="w-10 h-10 rounded-xl bg-[#D6B46E]/15 border border-[#D6B46E]/35 flex items-center justify-center text-[#D6B46E] mb-2.5">
          <ImageIcon className="w-5 h-5" />
        </div>
        <span className="font-display font-bold text-sm sm:text-base text-white/95 line-clamp-1">
          {title}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6B46E] mt-1">
          Image Coming Soon
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      priority={priority}
      onError={() => setHasError(true)}
      className={`object-cover object-center ${className}`}
    />
  );
}
