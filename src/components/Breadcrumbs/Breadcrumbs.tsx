import Link from 'next/link';

import { Icon } from '@/components/Icon/Icon';

import styles from './Breadcrumbs.module.scss';

type Crumb = {
  label: string;
  href?: string;
};

type Props = {
  items: Crumb[];
};

export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <ol className={styles.list}>
        <li className={styles.item}>
          <Link href="/" className={styles.home} aria-label="Home">
            <Icon name="home" size={16} />
          </Link>
        </li>
        {items.map(({ label, href }, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={label} className={styles.item}>
              <Icon
                name="chevron-right"
                size={14}
                className={styles.separator}
              />
              {href && !isLast ? (
                <Link href={href} className={styles.link}>
                  {label}
                </Link>
              ) : (
                <span className={styles.current} aria-current="page">
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
