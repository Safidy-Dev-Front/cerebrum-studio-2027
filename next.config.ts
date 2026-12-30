import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "styles")],
  },
};

export default nextConfig;
