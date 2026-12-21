const preloadedUrls = new Set<string>();

export function preloadImage(src: string): void {
  if (typeof window === "undefined" || !src || preloadedUrls.has(src)) return;
  preloadedUrls.add(src);
  const img = new window.Image();
  img.src = src;
}
