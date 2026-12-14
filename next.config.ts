import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows next/image to optimize the YouTube video thumbnails shown in
    // the Latest Video section and Academy lesson pages (img.youtube.com /
    // i.ytimg.com), in addition to local /public assets, which need no
    // extra configuration.
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

export default nextConfig;
