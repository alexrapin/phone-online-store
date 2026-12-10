import Link from 'next/link';

import { ProductActions } from '@/components/ProductActions/ProductActions';
import { asset } from '@/lib/asset';
import { formatPrice } from '@/lib/utils/formatPrice';
import { getDiscountPercent } from '@/lib/utils/getDiscountPercent';
import { getProductUrl } from '@/lib/utils/getProductUrl';
import { Product, TechSpecs } from '@/types/product';

import styles from './ProductCard.module.scss';

type Props = {
  product: Product;
  /** "Brand new models" show only the regular price, like the old site. */
  showFullPriceOnly?: boolean;
  /** Set for cards in the first visible row to skip lazy loading. */
  priority?: boolean;
};

export function ProductCard({
  product,
  showFullPriceOnly = false,
  priority = false,
}: Props) {
  const { name, image, price, fullPrice, screen, capacity, ram } = product;
  const url = getProductUrl(product);
  const discount = showFullPriceOnly ? 0 : getDiscountPercent(fullPrice, price);

  const specs = [
    { title: TechSpecs.Screen, value: screen },
    { title: TechSpecs.Capacity, value: capacity },
    { title: TechSpecs.RAM, value: ram },
  ];

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(image)}
          alt={name}
          className={styles.image}
          width={208}
          height={196}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
        {discount > 0 && (
          <span className={styles.badge}>
            <span aria-hidden="true">−{discount}%</span>
            <span className="visually-hidden">{discount}% off</span>
          </span>
        )}
      </div>

      <h3 className={styles.title}>
        <Link href={url} className={styles.link}>
          {name}
        </Link>
      </h3>

      <p className={styles.price}>
        {showFullPriceOnly ? (
          <span className={styles.current}>{formatPrice(fullPrice)}</span>
        ) : (
          <>
            <span className={styles.current}>{formatPrice(price)}</span>
            {fullPrice > price && (
              <s className={styles.old}>
                <span className="visually-hidden">Regular price </span>
                {formatPrice(fullPrice)}
              </s>
            )}
          </>
        )}
      </p>

      <dl className={styles.specs}>
        {specs.map(({ title, value }) => (
          <div key={title} className={styles.spec}>
            <dt>{title}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.footer}>
        <ProductActions product={product} />
      </div>
    </article>
  );
}
