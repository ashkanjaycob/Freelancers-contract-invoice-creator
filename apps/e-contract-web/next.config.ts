import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "../../"),
  rewrites: async () => [
    {
      source: "/api/:path*",
      destination: `${process.env.BACKEND_PROXY_URL || 'http://localhost:3000'}/api/:path*`,
    },
  ],
};

export default nextConfig;
