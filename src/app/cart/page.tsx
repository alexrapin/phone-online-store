import type { Metadata } from 'next';

import { BackButton } from '@/components/BackButton/BackButton';
import { Breadcrumbs } from '@/components/Breadcrumbs/Breadcrumbs';
import { CartView } from '@/components/CartView/CartView';

import styles from '../shared-page.module.scss';

export const metadata: Metadata = {
  title: 'Cart',
  description:
    'Your Nice Gadgets cart: change quantities, remove items and see the total.',
  alternates: { canonical: '/cart/' },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.topBar}>
        <Breadcrumbs items={[{ label: 'Cart' }]} />
        <BackButton fallbackHref="/" />
      </div>
      <CartView />
    </div>
  );
}
