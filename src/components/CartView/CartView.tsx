'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CheckoutDialog } from '@/components/CheckoutDialog/CheckoutDialog';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { Icon } from '@/components/Icon/Icon';
import { useStore } from '@/components/StoreProvider/StoreProvider';
import { asset } from '@/lib/asset';
import { formatPrice } from '@/lib/utils/formatPrice';
import { getProductUrl } from '@/lib/utils/getProductUrl';

import styles from './CartView.module.scss';

const REMOVE_ANIMATION_MS = 220;

function CartSkeleton() {
  return (
    <div className={styles.layout} aria-hidden="true">
      <div className={styles.list}>
        {[0, 1].map(key => (
          <div key={key} className={`${styles.item} ${styles.skeletonItem}`}>
            <span className={styles.skeleton} />
          </div>
        ))}
      </div>
      <div className={`${styles.summary} ${styles.skeletonSummary}`}>
        <span className={styles.skeleton} />
      </div>
    </div>
  );
}

export function CartView() {
  const {
    isHydrated,
    cart,
    cartCount,
    cartTotal,
    changeQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [removing, setRemoving] = useState<number[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!isHydrated) {
    return (
      <>
        <h1 className={styles.title}>Cart</h1>
        <p className="visually-hidden" role="status">
          Loading cart
        </p>
        <CartSkeleton />
      </>
    );
  }

  if (cart.length === 0) {
    return (
      <EmptyState
        headingLevel="h1"
        icon="bag"
        title="Your cart is empty"
        text="Looks like you haven't added anything yet. Browse the catalog and pick something nice."
        action={{ href: '/phones', label: 'Shop phones' }}
        secondaryAction={{ href: '/favourites', label: 'Open favourites' }}
      />
    );
  }

  const handleRemove = (id: number) => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion) {
      removeFromCart(id);

      return;
    }

    setRemoving(current => [...current, id]);
    window.setTimeout(() => {
      removeFromCart(id);
      setRemoving(current => current.filter(item => item !== id));
    }, REMOVE_ANIMATION_MS);
  };

  return (
    <>
      <h1 className={styles.title}>
        Cart <span className={styles.titleCount}>{cartCount}</span>
      </h1>

      <div className={styles.layout}>
        <ul className={styles.list} aria-label="Products in cart">
          {cart.map(item => {
            const url = getProductUrl(item);

            return (
              <li
                key={item.id}
                className={`${styles.item} ${removing.includes(item.id) ? styles.removing : ''}`}
              >
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Icon name="close" size={18} />
                </button>

                <Link
                  href={url}
                  className={styles.media}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(item.image)}
                    alt=""
                    width={80}
                    height={80}
                    loading="lazy"
                  />
                </Link>

                <Link href={url} className={styles.name}>
                  {item.name}
                </Link>

                <div
                  className={styles.quantity}
                  role="group"
                  aria-label={`Quantity of ${item.name}`}
                >
                  <button
                    type="button"
                    className={styles.qtyButton}
                    onClick={() => changeQuantity(item.id, -1)}
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Icon name="minus" size={16} />
                  </button>
                  <output className={styles.qtyValue} aria-live="polite">
                    {item.quantity}
                  </output>
                  <button
                    type="button"
                    className={styles.qtyButton}
                    onClick={() => changeQuantity(item.id, 1)}
                    disabled={item.quantity >= 99}
                    aria-label="Increase quantity"
                  >
                    <Icon name="plus" size={16} />
                  </button>
                </div>

                <p className={styles.price}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            );
          })}
        </ul>

        <aside className={styles.summary} aria-label="Order summary">
          <p className={styles.total}>{formatPrice(cartTotal)}</p>
          <p className={styles.totalLabel}>
            Total for {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </p>
          <button
            type="button"
            className={styles.checkout}
            onClick={() => setIsCheckoutOpen(true)}
          >
            Checkout
          </button>
          <p className={styles.note}>
            <Icon name="shield" size={16} />
            Demo store: no payment is taken.
          </p>
        </aside>
      </div>

      <CheckoutDialog
        open={isCheckoutOpen}
        total={formatPrice(cartTotal)}
        onClose={() => setIsCheckoutOpen(false)}
        onConfirm={() => {
          setIsCheckoutOpen(false);
          clearCart();
        }}
      />
    </>
  );
}
