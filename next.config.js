/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fix SWC binary issue on Windows
  experimental: {
    forceSwcTransforms: false,
  },
};

module.exports = nextConfig;
