import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
    resolveAliases: {
      "@": "./src",
    },
  },
};

export default nextConfig;
