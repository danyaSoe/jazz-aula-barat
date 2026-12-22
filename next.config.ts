import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  // Alamat lama halaman sejarah.
  redirects: async () => [{ source: "/filosofi", destination: "/sejarah", permanent: false }],
};

export default nextConfig;
