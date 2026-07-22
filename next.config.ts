import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Old Google Sites URL parity
      { source: "/home", destination: "/", permanent: true },
      // Corrected spelling of the blog post slug
      {
        source: "/spiritual-tidbits/recognizing-krishnas-will",
        destination: "/spiritual-tidbits/recongnizing-krishnas-will",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
