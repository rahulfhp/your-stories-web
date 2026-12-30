import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Website routes import first-paint CSS. The shared full sheet stays in a dynamic chunk.
  experimental: { inlineCss: true },
  compress: true,
  async headers() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(www\\.)?yourhourapp\\.com' }],
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          {
            key: 'Content-Security-Policy-Report-Only',
            value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data: https:; font-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https:; connect-src 'self' https:; frame-src https:",
          },
        ],
      },
      {
        source: '/yourhour-website-img/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/blog/phone-timer-lock-app-phone-addiction-controller-what-is-digital-wellbeing-5-powerful-habits-stop-doomscrolling-13',
        has: [{ type: 'host', value: '(www\\.)?yourhourapp\\.com' }],
        destination: 'https://www.yourhourapp.com/blog/what-is-digital-wellbeing-5-powerful-habits-stop-doomscrolling-13',
        permanent: true,
      },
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
