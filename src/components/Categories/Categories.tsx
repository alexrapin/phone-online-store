import Link from 'next/link';

import { Icon } from '@/components/Icon/Icon';
import { asset } from '@/lib/asset';

import styles from './Categories.module.scss';

export type CategoryTile = {
  href: string;
  title: string;
  count: number;
  image: string;
  tone: 'violet' | 'ocean' | 'sunset';
};

type Props = {
  categories: CategoryTile[];
};

export function Categories({ categories }: Props) {
  return (
    <section className={styles.section} aria-labelledby="categories-title">
      <h2 id="categories-title" className={styles.heading}>
        Shop by category
      </h2>

      <ul className={styles.grid}>
        {categories.map(({ href, title, count, image, tone }) => (
          <li key={href}>
            <Link href={href} className={`${styles.tile} ${styles[tone]}`}>
              <span className={styles.visual} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(image)}
                  alt=""
                  className={styles.image}
                  width={240}
                  height={240}
                  loading="lazy"
                />
              </span>
              <span className={styles.body}>
                <span className={styles.title}>{title}</span>
                <span className={styles.count}>{count} models</span>
              </span>
              <span className={styles.arrow} aria-hidden="true">
                <Icon name="arrow-right" size={18} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
