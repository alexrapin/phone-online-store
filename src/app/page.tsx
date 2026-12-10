// TEMPORARY page for migration step 1: proves that data, images,
// fonts and the static export work. Replaced by the real home page
// in step 3.
import { asset } from '@/lib/asset';
import {
  CATEGORIES,
  getCategoryCounts,
  getProductsByCategory,
} from '@/lib/products';

import styles from './page.module.scss';

export default function HomePage() {
  const counts = getCategoryCounts();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Nice Gadgets — Next.js migration</h1>
      <p className={styles.note}>
        Step 1: new project skeleton. Data, images and fonts are wired up.
      </p>

      {CATEGORIES.map(category => (
        <section key={category} className={styles.section}>
          <h2 className={styles.subtitle}>
            {category} <span className={styles.count}>{counts[category]}</span>
          </h2>

          <ul className={styles.grid}>
            {getProductsByCategory(category)
              .slice(0, 4)
              .map(product => (
                <li key={product.id} className={styles.card}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(product.image)}
                    alt={product.name}
                    className={styles.image}
                    loading="lazy"
                  />
                  <p className={styles.name}>{product.name}</p>
                  <p className={styles.price}>
                    ${product.price}{' '}
                    {product.fullPrice !== product.price && (
                      <s className={styles.fullPrice}>${product.fullPrice}</s>
                    )}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
