'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { recordPageView } from '@/lib/navigationHistory';

export function NavigationTracker() {
  const pathname = usePathname();

  useEffect(() => {
    recordPageView(pathname);
  }, [pathname]);

  return null;
}
