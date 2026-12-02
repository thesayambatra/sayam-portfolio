/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Assets load from /portfolio/_next/... so the Cloudflare Worker routes them
  // to this deployment instead of the Defence app (which owns /_next).
  assetPrefix: '/portfolio',
};

export default nextConfig;
