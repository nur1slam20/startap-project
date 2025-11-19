/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  },
  images: {
    domains: ["localhost"],
    formats: ["image/avif", "image/webp"],
  },
  // Performance optimizations
  compress: true,
  poweredByHeader: false,
  // Production optimizations
  swcMinify: true,
  // Experimental features for better performance
  experimental: {
    optimizeCss: true,
  },
};

module.exports = nextConfig;
