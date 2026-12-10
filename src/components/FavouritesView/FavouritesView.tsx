'use client';

import { useState } from 'react';

import { EmptyState } from '@/components/EmptyState/EmptyState';
import {
  ProductGrid,
  ProductGridSkeleton,
} from '@/components/ProductGrid/ProductGrid';
import { SearchField } from '@/components/SearchField/SearchField';
import { useStore } from '@/components/StoreProvider/StoreProvider';
import { findProduct } from '@/lib/utils/findProduct';

import styles from './FavouritesView.module.scss';

export function FavouritesView() {
  const { isHydrated, favourites } = useStore();
  const [query, setQuery] = useState('');

  if (!isHydrated) {
    return (
      <>
        <h1 className={styles.title}>Favourites</h1>
        <p className="visually-hidden" role="status">
          Loading favourites
        </p>
        <ProductGridSkeleton count={4} />
      </>
    );
  }

  if (favourites.length === 0) {
    return (
      <EmptyState
        headingLevel="h1"
        icon="heart"
        title="No favourites yet"
        text="Tap the heart on any product to save it here and come back to it later."
        action={{ href: '/phones', label: 'Browse phones' }}
        secondaryAction={{ href: '/', label: 'Go to home' }}
      />
    );
  }

  const visible = findProduct(favourites, query);

  return (
    <>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Favourites</h1>
          <p className={styles.count}>
            {favourites.length} {favourites.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        {favourites.length > 1 && (
          <div className={styles.search}>
            <SearchField
              label="Search in favourites"
              placeholder="Search favourites"
              value={query}
              onChange={setQuery}
              debounceMs={250}
            />
          </div>
        )}
      </header>

      <p className="visually-hidden" aria-live="polite">
        {query ? `${visible.length} results for ${query}` : ''}
      </p>

      {visible.length > 0 ? (
        <ProductGrid products={visible} />
      ) : (
        <p className={styles.nothing}>
          Nothing in your favourites matches “{query}”.
        </p>
      )}
    </>
  );
}
