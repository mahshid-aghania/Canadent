import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/courses/preventing-burnout-in-dentistry",
        destination: "/courses/the-mindful-dental-leader",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
