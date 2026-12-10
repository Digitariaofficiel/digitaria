import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique : le site reste hébergeable sur GitHub Pages (digitaria.ch)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
