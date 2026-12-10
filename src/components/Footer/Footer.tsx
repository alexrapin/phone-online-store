import Link from 'next/link';

import { BackToTop } from '@/components/BackToTop/BackToTop';
import { Icon } from '@/components/Icon/Icon';
import { Logo } from '@/components/Logo/Logo';

import styles from './Footer.module.scss';

const SHOP_LINKS = [
  { href: '/phones', label: 'Phones' },
  { href: '/tablets', label: 'Tablets' },
  { href: '/accessories', label: 'Accessories' },
];

const ACCOUNT_LINKS = [
  { href: '/favourites', label: 'Favourites' },
  { href: '/cart', label: 'Cart' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>
            Phones, tablets and accessories, picked with care.
          </p>
        </div>

        <nav className={styles.columns} aria-label="Footer">
          <div className={styles.column}>
            <h2 className={styles.heading}>Shop</h2>
            <ul className={styles.list}>
              {SHOP_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h2 className={styles.heading}>Your stuff</h2>
            <ul className={styles.list}>
              {ACCOUNT_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className={styles.top}>
          <BackToTop />
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {new Date().getFullYear()} Nice Gadgets. Demo store, no real orders.
        </p>
        <a
          href="https://github.com/alexrapin"
          className={styles.author}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="github" size={16} />
          Made by Oleksandr
        </a>
      </div>
    </footer>
  );
}
