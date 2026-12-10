import type { NextConfig } from 'next';

// GitHub Pages serves the site from /phone-online-store/.
// Locally (npm run dev / npm run build) the site lives at the root.
const basePath =
  process.env.GITHUB_PAGES === 'true' ? '/phone-online-store' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
