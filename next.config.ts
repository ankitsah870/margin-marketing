import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A lockfile higher up the folder tree would otherwise be picked as the workspace root.
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // The second site moved to its own project; links to its old /v2 pages here go there.
  async redirects() {
    return [
      { source: "/v2", destination: "https://marginreview.vercel.app/", permanent: true },
      { source: "/v2/:path*", destination: "https://marginreview.vercel.app/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
