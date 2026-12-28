import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The royal card is a plain static page in public/royal-invitation; its files need the full path to load.
  redirects: async () => [{ source: "/royal", destination: "/royal-invitation/index.html", permanent: false }],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
