import type { Metadata } from 'next';

import { Breadcrumbs } from '@/components/Breadcrumbs/Breadcrumbs';
import { FavouritesView } from '@/components/FavouritesView/FavouritesView';

import styles from '../shared-page.module.scss';

export const metadata: Metadata = {
  title: 'Favourites',
  description:
    'Products you saved at Nice Gadgets, ready to compare or add to cart.',
  alternates: { canonical: '/favourites/' },
  robots: { index: false, follow: true },
};

export default function FavouritesPage() {
  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.topBar}>
        <Breadcrumbs items={[{ label: 'Favourites' }]} />
      </div>
      <FavouritesView />
    </div>
  );
}
