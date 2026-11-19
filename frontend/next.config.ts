import type { NextConfig } from "next";
// import * as projectConfig from "@abhishekchalla/config";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  devIndicators: false,
  transpilePackages: ["@abhishekchalla/notion"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
