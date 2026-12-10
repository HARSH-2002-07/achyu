import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  // The site is a single page now; keep old division links working.
  async redirects() {
    return [
      { source: "/events", destination: "/#events", permanent: false },
      { source: "/ranthambore", destination: "/#ranthambore", permanent: false },
    ];
  },
};

export default nextConfig;
