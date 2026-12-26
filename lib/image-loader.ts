const RESIZABLE = /^\/images\/.+\.(png|jpe?g|webp)$/i;
const RESIZED = /\/_img\/\d+(\/images\/.+)\.webp$/;

/** next/image loader: points at the copies made by scripts/optimize-images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!RESIZABLE.test(src)) return src;
  // The copies only exist after a build, so `npm run dev` serves the original file.
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_img/${width}${src}.webp`;
}

/** Full-quality original for a URL produced by the loader. */
export function originalImage(url: string): string {
  const { pathname } = new URL(url, "http://localhost");
  return pathname.match(RESIZED)?.[1] ?? pathname;
}
