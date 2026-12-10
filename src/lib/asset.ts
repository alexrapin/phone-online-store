// Prefixes a path from /public with the basePath, so images and icons
// work both locally ("/img/...") and on GitHub Pages
// ("/phone-online-store/img/..."). Next.js does not add basePath to
// plain <img> / unoptimized <Image> sources by itself.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const asset = (src: string): string => {
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) {
    return src;
  }

  return `${BASE_PATH}/${src.replace(/^\/+/, '')}`;
};
