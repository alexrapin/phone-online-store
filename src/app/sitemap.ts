import type { MetadataRoute } from 'next';

import { CATEGORIES, getProductDetailsList } from '@/lib/products';
import { absoluteUrl } from '@/lib/site';

// Generated once at build time into out/sitemap.xml.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    ...CATEGORIES.map(category => ({
      url: absoluteUrl(`/${category}`),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];

  const products = CATEGORIES.flatMap(category =>
    getProductDetailsList(category).map(({ id }) => ({
      url: absoluteUrl(`/${category}/${id}`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  );

  return [...pages, ...products];
}
