import type { NextConfig } from 'next';

// GitHub Pages serves the site from /phone-online-store/.
// Locally (npm run dev / npm run build) the site lives at the root.
// `npm run build:pages` is detected through npm_lifecycle_event, so the
// script works the same in bash, PowerShell and cmd without cross-env.
const isPagesBuild =
  process.env.GITHUB_PAGES === 'true' ||
  process.env.npm_lifecycle_event === 'build:pages';

const basePath = isPagesBuild ? '/phone-online-store' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
