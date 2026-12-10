'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useId } from 'react';

import { Icon } from '@/components/Icon/Icon';
import { Pagination } from '@/components/Pagination/Pagination';
import { ProductGrid } from '@/components/ProductGrid/ProductGrid';
import { SearchField } from '@/components/SearchField/SearchField';
import { SelectField } from '@/components/SelectField/SelectField';
import {
  CatalogState,
  DEFAULT_CATALOG_STATE,
  DEFAULT_PER_PAGE,
  DEFAULT_SORT,
  PER_PAGE_OPTIONS,
  SORT_OPTIONS,
  getCatalogPage,
  parseCatalogState,
} from '@/lib/catalog';
import { getSearchWith } from '@/lib/utils/getSearchWith';
import { Product, SearchParams } from '@/types/product';

import styles from './Catalog.module.scss';

type ViewProps = {
  products: Product[];
  state: CatalogState;
  getPageHref: (page: number) => string;
  onChange?: (params: SearchParams, mode?: 'push' | 'replace') => void;
};

function CatalogView({ products, state, getPageHref, onChange }: ViewProps) {
  const resultsId = useId();
  const { items, total, page, pageCount } = getCatalogPage(products, state);
  const isInteractive = Boolean(onChange);

  const scrollToResults = () => {
    document
      .getElementById(resultsId)
      ?.scrollIntoView({ block: 'start', behavior: 'auto' });
  };

  return (
    <div className={styles.catalog}>
      <div className={styles.toolbar} role="search">
        <div className={styles.search}>
          <SearchField
            label="Search in this category"
            placeholder="Search by name"
            value={state.query}
            disabled={!isInteractive}
            onChange={query =>
              onChange?.({ query: query || null, page: null }, 'replace')
            }
          />
        </div>
        <SelectField
          label="Sort by"
          value={state.sort}
          options={SORT_OPTIONS}
          disabled={!isInteractive}
          onChange={sort =>
            onChange?.({
              sort: sort === DEFAULT_SORT ? null : sort,
              page: null,
            })
          }
        />
        <SelectField
          label="Items on page"
          value={state.perPage}
          options={PER_PAGE_OPTIONS}
          disabled={!isInteractive}
          onChange={perPage =>
            onChange?.({
              perPage: perPage === DEFAULT_PER_PAGE ? null : perPage,
              page: null,
            })
          }
        />
      </div>

      <p id={resultsId} className={styles.summary} aria-live="polite">
        {state.query ? (
          <>
            {total} {total === 1 ? 'result' : 'results'} for “{state.query}”
          </>
        ) : (
          <>
            Showing {items.length} of {total}
          </>
        )}
      </p>

      {items.length > 0 ? (
        <ProductGrid products={items} />
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <Icon name="search" size={28} />
          </span>
          <h2 className={styles.emptyTitle}>Nothing found</h2>
          <p className={styles.emptyText}>
            There are no products matching “{state.query}”. Try a shorter or
            different name.
          </p>
          <button
            type="button"
            className={styles.emptyButton}
            onClick={() => onChange?.({ query: null, page: null }, 'replace')}
          >
            Clear search
          </button>
        </div>
      )}

      <Pagination
        page={page}
        pageCount={pageCount}
        getHref={getPageHref}
        onNavigate={scrollToResults}
      />
    </div>
  );
}

type Props = {
  products: Product[];
};

/**
 * Catalog state (sort, perPage, page, query) lives in the URL, so any
 * view can be shared by link. Must be rendered inside <Suspense>:
 * useSearchParams has no value while the page is statically exported.
 */
export function Catalog({ products }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const state = parseCatalogState(searchParams);

  const buildHref = useCallback(
    (params: SearchParams) => {
      const query = getSearchWith(searchParams, params);

      return query ? `${pathname}?${query}` : pathname;
    },
    [pathname, searchParams],
  );

  const handleChange = useCallback(
    (params: SearchParams, mode: 'push' | 'replace' = 'push') => {
      router[mode](buildHref(params), { scroll: false });
    },
    [buildHref, router],
  );

  const getPageHref = useCallback(
    (page: number) => buildHref({ page: page === 1 ? null : String(page) }),
    [buildHref],
  );

  return (
    <CatalogView
      products={products}
      state={state}
      getPageHref={getPageHref}
      onChange={handleChange}
    />
  );
}

/**
 * What the static HTML contains before search params are known:
 * the default view (newest first, first page), so the page has real
 * content for users and crawlers instead of an empty placeholder.
 */
export function CatalogFallback({ products }: Props) {
  const pathname = usePathname();

  return (
    <CatalogView
      products={products}
      state={DEFAULT_CATALOG_STATE}
      getPageHref={page => (page === 1 ? pathname : `${pathname}?page=${page}`)}
    />
  );
}
