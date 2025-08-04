/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@monorepo/ui', '@monorepo/utils', '@monorepo/types'],
  images: {
    domains: ['images.unsplash.com'],
  },
};

module.exports = nextConfig; 