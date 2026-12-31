/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
  webpack(config, { dev }) {
    if (dev) {
      config.watchOptions = {
        poll: 2000,
        aggregateTimeout: 300,
        ignored: ['**/node_modules'],
      };
    }
    return config;
  },
  onDemandEntries: {
    maxInactiveAge: 10000,
    pagesBufferLength: 2,
  },
  async redirects() {
    return [
      { source: '/ads', destination: '/advertise', permanent: false },
      { source: '/index.html', destination: '/', permanent: true },
      // Guides that were renamed. The old addresses lead to the new pages.
      { source: '/guides/sudan/meroe', destination: '/guides/sudan/meroe-pyramids', permanent: true },
      { source: '/guides/sudan/jebel-barkal', destination: '/guides/sudan/jebel-barkal-karima', permanent: true },
      { source: '/guides/sudan/khartoum', destination: '/guides/sudan/khartoum-nile-confluence', permanent: true },
      { source: '/guides/dr-congo', destination: '/guides/congo-drc', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "Access-Control-Allow-Origin", value: process.env.CORS_ORIGINS || "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
