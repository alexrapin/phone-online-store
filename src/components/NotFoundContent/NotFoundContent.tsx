'use client';

import { useSyncExternalStore } from 'react';

import { EmptyState } from '@/components/EmptyState/EmptyState';
import { CATEGORY_INFO } from '@/lib/categories';
import { ProductCategory } from '@/types/product';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const subscribe = () => () => {};
const getPath = () => window.location.pathname.slice(BASE_PATH.length);
const getServerPath = () => null;

// GitHub Pages serves the same 404.html for every unknown URL, so the
// message is picked on the client from the address: a broken product
// link gets "Product not found" and a way back to its category.
export function NotFoundContent() {
  const path = useSyncExternalStore(subscribe, getPath, getServerPath);
  const match = path?.match(/^\/(phones|tablets|accessories)\/[^/]+/);

  if (match) {
    const category = match[1] as ProductCategory;

    return (
      <EmptyState
        headingLevel="h1"
        icon="search"
        title="Product not found"
        text="This product may have been removed or the link is broken. Have a look at similar ones in the catalog."
        action={{
          href: `/${category}`,
          label: `See all ${CATEGORY_INFO[category].label.toLowerCase()}`,
        }}
        secondaryAction={{ href: '/', label: 'Go to home' }}
      />
    );
  }

  return (
    <EmptyState
      headingLevel="h1"
      code="404"
      icon="search"
      title="Page not found"
      text="The page you are looking for doesn't exist or has been moved."
      action={{ href: '/', label: 'Go to home' }}
      secondaryAction={{ href: '/phones', label: 'Browse phones' }}
    />
  );
}
