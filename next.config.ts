import type { NextConfig } from "next";

// The site is exported as plain files (`out/`). There is no Next.js server in
// production, so its server-side security holes do not apply. The only code
// that runs on request is worker/index.ts (contact form).
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./app/lib/imageLoader.ts",
    // Keep in sync with WIDTHS in scripts/images.mjs.
    imageSizes: [256, 384],
    deviceSizes: [640, 828, 1080],
  },
};

export default nextConfig;
