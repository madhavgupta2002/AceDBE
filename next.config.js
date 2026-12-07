/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/entrance', destination: '/pyqs', permanent: true }];
  },
  // Stay inside the Vercel Hobby allotments (5K transformations / 300K cache reads a month): the only
  // next/image is a small local logo, so serve images as-is.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        // Question banks, notes, figures and the bank manifest only change on deploy. Let browsers reuse them
        // for 10 minutes and serve stale copies for a day while revalidating, so revisits during exam time
        // skip the network instead of costing CDN requests and data transfer.
        source: '/data/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=600, stale-while-revalidate=86400' }],
      },
      {
        source: '/:file(icon.png|clipart-logo.png|og-image.png)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
  swcMinify: true,
  // Fallback to Babel if SWC fails
  experimental: {
    forceSwcTransforms: false,
  },
}

module.exports = nextConfig
