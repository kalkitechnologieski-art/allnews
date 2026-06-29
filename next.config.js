/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'kalki-intelligence.in' }],
  },
  webpack: (config) => config,
};
module.exports = nextConfig;
