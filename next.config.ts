import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    qualities: [25, 50, 75, 85],
  },
  // The Services page was replaced by Tools; keep old links working.
  async redirects() {
    return [{ source: "/services", destination: "/tools", permanent: true }];
  },
};

export default nextConfig;
