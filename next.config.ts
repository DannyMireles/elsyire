import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the canvas pristine — no floating dev badge.
  devIndicators: false,
  experimental: {
    // Painting uploads travel through a Server Action; lift the 1 MB default.
    // (Images are also downscaled in the browser first — see PieceForm.)
    serverActions: { bodySizeLimit: "12mb" },
  },
  images: {
    // Uploaded images are served from Vercel Blob in production.
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
};

export default nextConfig;
