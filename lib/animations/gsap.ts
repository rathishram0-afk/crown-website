"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function revealMaskedLeftToRight(
  target: gsap.TweenTarget,
  options?: { delay?: number; stagger?: number }
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.fromTo(
    target,
    { x: -32, opacity: 0, clipPath: "inset(0 100% 0 0)" },
    {
      x: 0,
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      duration: 1.05,
      delay: options?.delay ?? 0.12,
      stagger: options?.stagger ?? 0.1,
      ease: "power3.out",
      clearProps: "transform,clipPath",
    }
  );
}

export function revealHeadingLines(
  target: gsap.TweenTarget,
  options?: { delay?: number; stagger?: number }
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    y: 42,
    opacity: 0,
    duration: 1.15,
    delay: options?.delay ?? 0.12,
    stagger: options?.stagger ?? 0.14,
    ease: "expo.out",
    clearProps: "transform",
  });
}

export function revealHeading(
  target: gsap.TweenTarget,
  options?: { delay?: number; scrollTrigger?: ScrollTrigger.Vars }
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    y: 28,
    opacity: 0,
    duration: 0.75,
    delay: options?.delay ?? 0,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: options?.scrollTrigger,
  });
}

export function revealText(
  target: gsap.TweenTarget,
  options?: { delay?: number; scrollTrigger?: ScrollTrigger.Vars }
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    y: 18,
    opacity: 0,
    duration: 0.65,
    delay: options?.delay ?? 0,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: options?.scrollTrigger,
  });
}

export function revealImage(
  target: gsap.TweenTarget,
  options?: { scrollTrigger?: ScrollTrigger.Vars }
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.fromTo(
    target,
    { clipPath: "inset(0 100% 0 0)", opacity: 0.6 },
    {
      clipPath: "inset(0 0% 0 0)",
      opacity: 1,
      duration: 0.9,
      ease: "power3.inOut",
      clearProps: "clipPath",
      scrollTrigger: options?.scrollTrigger,
    }
  );
}

export function staggerCards(
  targets: gsap.TweenTarget,
  triggerEl: Element | string
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(targets, {
    y: 26,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: {
      trigger: triggerEl,
      start: "top 84%",
      once: true,
    },
  });
}

export function revealFromLeft(
  target: gsap.TweenTarget,
  triggerEl?: Element | string
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    x: -28,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: triggerEl
      ? { trigger: triggerEl, start: "top 85%", once: true }
      : undefined,
  });
}

export function revealFromRight(
  target: gsap.TweenTarget,
  triggerEl?: Element | string
) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    x: 28,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    clearProps: "transform",
    scrollTrigger: triggerEl
      ? { trigger: triggerEl, start: "top 85%", once: true }
      : undefined,
  });
}

export function pageTransition(target: gsap.TweenTarget) {
  ensureGsapRegistered();
  if (prefersReducedMotion()) return;
  return gsap.from(target, {
    y: 12,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
    clearProps: "transform",
  });
}
