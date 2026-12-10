import Link from 'next/link';

import { Icon } from '@/components/Icon/Icon';
import { getPaginationItems } from '@/lib/catalog';

import styles from './Pagination.module.scss';

type Props = {
  page: number;
  pageCount: number;
  getHref: (page: number) => string;
  onNavigate?: () => void;
};

// Real links (not buttons): every page has its own shareable URL and
// works with middle-click / "open in new tab".
export function Pagination({ page, pageCount, getHref, onNavigate }: Props) {
  if (pageCount <= 1) {
    return null;
  }

  const items = getPaginationItems(page, pageCount);
  const isFirst = page === 1;
  const isLast = page === pageCount;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {isFirst ? (
        <span
          className={`${styles.arrow} ${styles.disabled}`}
          aria-hidden="true"
        >
          <Icon name="chevron-left" size={18} />
        </span>
      ) : (
        <Link
          href={getHref(page - 1)}
          className={styles.arrow}
          aria-label="Previous page"
          onClick={onNavigate}
          scroll={false}
        >
          <Icon name="chevron-left" size={18} />
        </Link>
      )}

      <ul className={styles.list}>
        {items.map((item, index) =>
          item === 'gap' ? (
            <li key={`gap-${index}`} className={styles.gap} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={getHref(item)}
                className={`${styles.page} ${item === page ? styles.active : ''}`}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`Page ${item}`}
                onClick={onNavigate}
                scroll={false}
              >
                {item}
              </Link>
            </li>
          ),
        )}
      </ul>

      {isLast ? (
        <span
          className={`${styles.arrow} ${styles.disabled}`}
          aria-hidden="true"
        >
          <Icon name="chevron-right" size={18} />
        </span>
      ) : (
        <Link
          href={getHref(page + 1)}
          className={styles.arrow}
          aria-label="Next page"
          onClick={onNavigate}
          scroll={false}
        >
          <Icon name="chevron-right" size={18} />
        </Link>
      )}
    </nav>
  );
}
