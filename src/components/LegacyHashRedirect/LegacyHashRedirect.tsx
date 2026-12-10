'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// The old CRA site used HashRouter (e.g. `/#/phones/apple-iphone-11-...`).
// Shared links of that kind now land on the home page, so forward them
// to the matching route of the new site.
export function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const { hash } = window.location;

    if (!hash.startsWith('#/')) {
      return;
    }

    const [path, query = ''] = hash.slice(1).split('?');
    const target = path === '/home' ? '/' : path;

    router.replace(`${target}${query ? `?${query}` : ''}`);
  }, [router]);

  return null;
}
