import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  // Thumbnail video YouTube.
  images: { remotePatterns: [new URL("https://i.ytimg.com/vi/**")] },
  // Alamat lama halaman sejarah.
  redirects: async () => [{ source: "/filosofi", destination: "/sejarah", permanent: false }],
};

export default nextConfig;
