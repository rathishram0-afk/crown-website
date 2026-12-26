import { getImageProps } from "next/image";

const preloadedUrls = new Set<string>();

/** Fetches the same resized copy that <Image fill sizes={sizes}> will ask for. */
export function preloadImage(src: string, sizes: string): void {
  if (typeof window === "undefined" || !src || preloadedUrls.has(src)) return;
  preloadedUrls.add(src);
  const { props } = getImageProps({ src, alt: "", fill: true, sizes });
  const img = new window.Image();
  img.sizes = sizes;
  if (props.srcSet) img.srcset = props.srcSet;
  img.src = props.src;
}
