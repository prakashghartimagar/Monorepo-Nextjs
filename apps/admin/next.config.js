/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@monorepo/ui', '@monorepo/utils', '@monorepo/types'],
};

module.exports = nextConfig; 