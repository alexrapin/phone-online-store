import { findProduct } from '@/lib/utils/findProduct';
import { getSortedProducts } from '@/lib/utils/getSortedProducts';
import { PerPage, Product, SortType } from '@/types/product';

export const SORT_OPTIONS = [
  { value: SortType.Newest, label: 'Newest' },
  { value: SortType.Alphabetically, label: 'Alphabetically' },
  { value: SortType.Cheapest, label: 'Cheapest' },
] as const;

export const PER_PAGE_OPTIONS = [
  { value: String(PerPage.Four), label: '4' },
  { value: String(PerPage.Eight), label: '8' },
  { value: String(PerPage.Sixteen), label: '16' },
  { value: 'all', label: 'All' },
] as const;

export const DEFAULT_SORT = SortType.Newest;
export const DEFAULT_PER_PAGE = String(PerPage.Sixteen);

export type CatalogState = {
  sort: SortType;
  /** "4" | "8" | "16" | "all" */
  perPage: string;
  page: number;
  query: string;
};

export const DEFAULT_CATALOG_STATE: CatalogState = {
  sort: DEFAULT_SORT,
  perPage: DEFAULT_PER_PAGE,
  page: 1,
  query: '',
};

type ParamsLike = { get(name: string): string | null };

export const parseCatalogState = (params: ParamsLike): CatalogState => {
  const sort = params.get('sort');
  const perPage = params.get('perPage')?.toLowerCase();
  const page = Number.parseInt(params.get('page') ?? '', 10);

  return {
    sort: SORT_OPTIONS.some(option => option.value === sort)
      ? (sort as SortType)
      : DEFAULT_SORT,
    perPage: PER_PAGE_OPTIONS.some(option => option.value === perPage)
      ? (perPage as string)
      : DEFAULT_PER_PAGE,
    page: Number.isFinite(page) && page > 0 ? page : 1,
    query: params.get('query')?.trim() ?? '',
  };
};

export type CatalogPage = {
  items: Product[];
  total: number;
  page: number;
  pageCount: number;
};

export const getCatalogPage = (
  products: Product[],
  { sort, perPage, page, query }: CatalogState,
): CatalogPage => {
  const filtered = query ? findProduct(products, query) : products;
  const sorted = getSortedProducts(filtered, sort);
  const size = perPage === 'all' ? sorted.length || 1 : Number(perPage);
  const pageCount = Math.max(1, Math.ceil(sorted.length / size));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * size;

  return {
    items: sorted.slice(start, start + size),
    total: sorted.length,
    page: currentPage,
    pageCount,
  };
};

/** Page numbers with gaps, e.g. [1, 'gap', 4, 5, 6, 'gap', 12]. */
export const getPaginationItems = (
  page: number,
  pageCount: number,
): (number | 'gap')[] => {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  const items: (number | 'gap')[] = [1];
  let start = Math.max(2, Math.min(page - 1, pageCount - 4));
  let end = Math.min(pageCount - 1, Math.max(page + 1, 5));

  // A gap that would hide a single page shows that page instead.
  if (start === 3) {
    start = 2;
  }

  if (end === pageCount - 2) {
    end = pageCount - 1;
  }

  if (start > 2) {
    items.push('gap');
  }

  for (let i = start; i <= end; i += 1) {
    items.push(i);
  }

  if (end < pageCount - 1) {
    items.push('gap');
  }

  items.push(pageCount);

  return items;
};
