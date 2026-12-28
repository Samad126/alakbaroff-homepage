import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The stylesheet is small; inlining it removes a render-blocking request.
  experimental: { inlineCss: true },
};

export default nextConfig;
