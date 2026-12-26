/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vercel's free image-optimisation quota is used up, so new images returned 402.
    // Serve the (already compressed) files directly instead.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    qualities: [25, 50, 75, 90, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      // Send every page of the old Vercel address to the real website
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'breathartstudio.vercel.app' }],
        destination: 'https://www.breathartstudio.com/:path*',
        permanent: true,
      },
      // Send the old Newborn & Maternity page to the new newborn landing page
      {
        source: '/services/newborn-maternity',
        destination: '/newborn-photography-dubai',
        permanent: true,
      },
      // Old blog that competed with the newborn page for the same searches
      {
        source: '/blog/best-newborn-photographer-dubai',
        destination: '/newborn-photography-dubai',
        permanent: true,
      },
      // Newborn guide blog merged into the newborn page (it competed for the same searches)
      {
        source: '/blog/newborn-photoshoot-dubai-guide',
        destination: '/newborn-photography-dubai',
        permanent: true,
      },
      // Old corporate blog that competed with the corporate page for the same searches
      {
        source: '/blog/corporate-photography-dubai-headshots',
        destination: '/services/corporate',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
