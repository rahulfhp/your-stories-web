import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Website routes import first-paint CSS. The shared full sheet stays in a dynamic chunk.
  experimental: { inlineCss: true },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'yourhourapp\\.com' }],
        destination: 'https://www.yourhourapp.com/:path*',
        statusCode: 301,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
