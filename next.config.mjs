/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // The project ships without an eslint config; never block production builds.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
