import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  /* Performa: tanpa header x-powered-by, kompresi respons aktif,
     dan tree-shaking agresif untuk ikon lucide. */
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
