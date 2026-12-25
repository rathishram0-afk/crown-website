"use client";

import * as React from "react";
import {
  motion,
  type MotionStyle,
  useReducedMotion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { cn } from "@/lib/utils";

export type SparkleShimmerPreset = "obsidian" | "chrome" | "champagne" | "burgundy";
export type SparkleShimmerSize = "sm" | "md" | "lg";

export interface SparkleShimmerButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd" | "style"
  > {
  style?: MotionStyle;
  preset?: SparkleShimmerPreset;
  size?: SparkleShimmerSize;
  showSparkles?: boolean;
  magnetic?: boolean;
}

const FOUR_POINT_STAR_PATH =
  "M12 0C12.35 8.1 15.9 11.65 24 12C15.9 12.35 12.35 15.9 12 24C11.65 15.9 8.1 12.35 0 12C8.1 11.65 11.65 8.1 12 0Z";

const SIZE_CLASSES: Record<SparkleShimmerSize, string> = {
  sm: "h-[38px] px-5 text-xs",
  md: "h-[46px] px-6 text-sm",
  lg: "h-[52px] px-7 text-base",
};

const PRESET_CLASSES: Record<SparkleShimmerPreset, string> = {
  champagne:
    "bg-gradient-to-br from-[#E4C687] via-[#D6B46E] to-[#B9955B] text-[#241A1E] border border-[#FFF5DC]/75 shadow-[0_8px_24px_rgba(185,149,91,0.35)]",
  burgundy:
    "bg-gradient-to-br from-[#541C2D] via-[#3B1421] to-[#281018] text-white border border-[#D6B46E]/55 shadow-[0_8px_24px_rgba(40,16,24,0.35)]",
  obsidian:
    "bg-[#09090b] text-white border border-white/80 shadow-[0_8px_24px_rgba(0,0,0,0.45)]",
  chrome:
    "bg-gradient-to-b from-[#fafafa] to-[#d4d4d8] text-[#09090b] border border-zinc-400/50 shadow-[0_8px_24px_rgba(0,0,0,0.2)]",
};

export const SparkleShimmerButton = React.forwardRef<
  HTMLButtonElement,
  SparkleShimmerButtonProps
>(function SparkleShimmerButton(
  {
    children,
    preset = "champagne",
    size = "md",
    showSparkles = true,
    magnetic = true,
    className,
    type = "button",
    onMouseMove,
    onMouseEnter,
    onMouseLeave,
    onClick,
    ...rest
  },
  ref
) {
  const prefersReduced = useReducedMotion() ?? false;
  const sweepControls = useAnimationControls();
  const [hovered, setHovered] = React.useState(false);

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 320, damping: 24, mass: 0.5 });
  const springY = useSpring(magY, { stiffness: 320, damping: 24, mass: 0.5 });

  const ptrX = useMotionValue(60);
  const ptrY = useMotionValue(22);
  const sheen = useMotionTemplate`radial-gradient(90px circle at ${ptrX}px ${ptrY}px, rgba(255,255,255,0.28), transparent 72%)`;

  const triggerSweep = () => {
    if (prefersReduced) return;
    void sweepControls.start({
      x: ["-100%", "100%"],
      opacity: [0, 0.9, 0.9, 0],
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
    });
  };

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      style={magnetic && !prefersReduced ? { x: springX, y: springY } : undefined}
    >
      <motion.button
        ref={ref}
        type={type}
        whileHover={prefersReduced ? undefined : { scale: 1.02 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const lx = e.clientX - r.left;
          const ly = e.clientY - r.top;
          ptrX.set(lx);
          ptrY.set(ly);
          if (magnetic && !prefersReduced) {
            magX.set(((lx / Math.max(1, r.width)) - 0.5) * 6);
            magY.set(((ly / Math.max(1, r.height)) - 0.5) * 4);
          }
          onMouseMove?.(e);
        }}
        onMouseEnter={(e) => {
          setHovered(true);
          triggerSweep();
          onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          setHovered(false);
          magX.set(0);
          magY.set(0);
          onMouseLeave?.(e);
        }}
        onClick={(e) => {
          triggerSweep();
          onClick?.(e);
        }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap overflow-hidden cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46E]",
          SIZE_CLASSES[size],
          PRESET_CLASSES[preset],
          className
        )}
        {...rest}
      >
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundImage: sheen, opacity: hovered ? 1 : 0 }}
          />
        )}
        <motion.span
          aria-hidden="true"
          initial={{ x: "-100%", opacity: 0 }}
          animate={sweepControls}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-24 items-center gap-[3px] rotate-[26deg]">
            <span className="block h-full w-[7px] bg-white/80" />
            <span className="block h-full w-[2px] bg-white/60" />
          </span>
        </motion.span>
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </motion.button>

      {showSparkles && (
        <>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute -top-1 left-2.5 text-[#FFF5DC] drop-shadow"
          >
            <path d={FOUR_POINT_STAR_PATH} fill="currentColor" />
          </svg>
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 right-2.5 text-[#FFF5DC] drop-shadow"
          >
            <path d={FOUR_POINT_STAR_PATH} fill="currentColor" />
          </svg>
        </>
      )}
    </motion.div>
  );
});

export default SparkleShimmerButton;
