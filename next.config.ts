import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep old video links working after giving each download a distinct name.
  redirects() {
    return [
      {
        source: '/tours/:demo(claude-mac|claude-windows|codex-mac|codex-windows)/tour.mp4',
        destination: '/tours/:demo/:demo.mp4',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
