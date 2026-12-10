'use client';

import { useEffect, useRef } from 'react';

import { Icon } from '@/components/Icon/Icon';

import styles from './CheckoutDialog.module.scss';

type Props = {
  open: boolean;
  total: string;
  onClose: () => void;
  onConfirm: () => void;
};

// Native <dialog> with showModal(): focus trap, Escape and inert
// background come from the browser.
export function CheckoutDialog({ open, total, onClose, onConfirm }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="checkout-title"
      aria-describedby="checkout-text"
      onClose={onClose}
      onClick={event => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.body}>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close"
        >
          <Icon name="close" size={20} />
        </button>
        <span className={styles.icon} aria-hidden="true">
          <Icon name="bag" size={28} />
        </span>
        <h2 id="checkout-title" className={styles.title}>
          This is a demo store
        </h2>
        <p id="checkout-text" className={styles.text}>
          Checkout isn&apos;t available, so no money will be charged for your{' '}
          <strong>{total}</strong> order. Do you want to clear the cart?
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={onConfirm}>
            Clear cart
          </button>
          <button type="button" className={styles.secondary} onClick={onClose}>
            Continue shopping
          </button>
        </div>
      </div>
    </dialog>
  );
}
