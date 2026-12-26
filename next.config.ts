import { existsSync } from "node:fs";
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

if (!isDev && !existsSync("public/_img")) {
  throw new Error("Resized images are missing. Build with `npm run build`, not `next build`.");
}

const nextConfig: NextConfig = {
  // Files named `page.dev.tsx` (the /admin mockup) are routes in `next dev` only. A static
  // export has no server to check a password, so /admin must not be in the build at all.
  pageExtensions: [...(isDev ? ["dev.tsx"] : []), "tsx", "ts", "jsx", "js"],
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Together these must match lib/image-widths.json, which the resize script reads.
    imageSizes: [96, 192, 384],
    deviceSizes: [640, 960, 1280, 1600],
  },
};

export default nextConfig;
