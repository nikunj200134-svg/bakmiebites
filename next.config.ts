import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/shop',
        destination: '/flavours',
        permanent: true,
      },
      {
        source: '/buy',
        destination: '/find-a-store',
        permanent: true,
      },
      {
        source: '/order',
        destination: '/find-a-store',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/nutrition',
        destination: '/ingredients',
        permanent: true,
      },
      {
        source: '/products/cheese-burst',
        destination: '/products/cheddar-cheese',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
