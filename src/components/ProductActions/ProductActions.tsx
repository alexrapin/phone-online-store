'use client';

import { Icon } from '@/components/Icon/Icon';
import { useStore } from '@/components/StoreProvider/StoreProvider';
import { Product } from '@/types/product';

import styles from './ProductActions.module.scss';

type Props = {
  product: Product;
  size?: 'md' | 'lg';
};

export function ProductActions({ product, size = 'md' }: Props) {
  const { isInCart, isFavourite, toggleCart, toggleFavourite } = useStore();
  const inCart = isInCart(product.id);
  const favourite = isFavourite(product.id);

  return (
    <div className={`${styles.actions} ${styles[size]}`}>
      <button
        type="button"
        className={`${styles.cart} ${inCart ? styles.cartAdded : ''}`}
        onClick={() => toggleCart(product)}
        title={inCart ? 'Click to remove from cart' : undefined}
      >
        {inCart && <Icon name="check" size={18} />}
        <span>
          {inCart ? (size === 'lg' ? 'Added to cart' : 'Added') : 'Add to cart'}
          <span className="visually-hidden">: {product.name}</span>
        </span>
      </button>

      <button
        type="button"
        className={`${styles.favourite} ${favourite ? styles.favouriteActive : ''}`}
        onClick={() => toggleFavourite(product)}
        aria-pressed={favourite}
        aria-label={`Add ${product.name} to favourites`}
      >
        <Icon name="heart" size={size === 'lg' ? 22 : 20} filled={favourite} />
      </button>
    </div>
  );
}
