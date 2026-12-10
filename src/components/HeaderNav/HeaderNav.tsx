'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { Icon, IconName } from '@/components/Icon/Icon';
import { useStore } from '@/components/StoreProvider/StoreProvider';
import { NAV_LINKS, isActivePath } from '@/lib/navigation';

import styles from './HeaderNav.module.scss';

const MD_QUERY = '(min-width: 768px)';

type ActionProps = {
  href: string;
  label: string;
  icon: IconName;
  count: number;
  isActive: boolean;
  showCount: boolean;
  onClick?: () => void;
  className?: string;
};

function ActionLink({
  href,
  label,
  icon,
  count,
  isActive,
  showCount,
  onClick,
  className,
}: ActionProps) {
  const hasCount = showCount && count > 0;

  return (
    <Link
      href={href}
      className={[styles.action, isActive && styles.actionActive, className]
        .filter(Boolean)
        .join(' ')}
      aria-current={isActive ? 'page' : undefined}
      aria-label={
        hasCount
          ? `${label}, ${count} ${count === 1 ? 'item' : 'items'}`
          : label
      }
      onClick={onClick}
    >
      <span className={styles.actionIcon}>
        <Icon name={icon} size={22} />
        {hasCount && (
          <span className={styles.badge} aria-hidden="true">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </span>
      <span className={styles.actionLabel}>{label}</span>
    </Link>
  );
}

export function HeaderNav() {
  const pathname = usePathname();
  const { isHydrated, cartCount, favourites } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  // Lock page scroll, close on Escape, and close when the layout
  // switches to the desktop navigation.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const media = window.matchMedia(MD_QUERY);
    const onMediaChange = () => media.matches && setIsMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    media.addEventListener('change', onMediaChange);
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      media.removeEventListener('change', onMediaChange);
    };
  }, [isMenuOpen]);

  const favouritesCount = favourites.length;
  const actions = [
    {
      href: '/favourites',
      label: 'Favourites',
      icon: 'heart' as const,
      count: favouritesCount,
    },
    { href: '/cart', label: 'Cart', icon: 'bag' as const, count: cartCount },
  ];

  const menu = (
    <div id={menuId} ref={menuRef} className={styles.mobileMenu}>
      <nav aria-label="Main" className={styles.mobileNav}>
        <ul className={styles.mobileList}>
          {NAV_LINKS.map(({ href, label }, index) => {
            const isActive = isActivePath(pathname, href);

            return (
              <li key={href} style={{ animationDelay: `${index * 40}ms` }}>
                <Link
                  href={href}
                  className={[
                    styles.mobileLink,
                    isActive && styles.mobileLinkActive,
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                  <Icon name="chevron-right" size={20} />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.mobileActions}>
        {actions.map(action => (
          <ActionLink
            key={action.href}
            {...action}
            isActive={isActivePath(pathname, action.href)}
            showCount={isHydrated}
            onClick={closeMenu}
            className={styles.mobileAction}
          />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <nav aria-label="Main" className={styles.nav}>
        <ul className={styles.list}>
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = isActivePath(pathname, href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[styles.link, isActive && styles.linkActive]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.actions}>
        {actions.map(action => (
          <ActionLink
            key={action.href}
            {...action}
            isActive={isActivePath(pathname, action.href)}
            showCount={isHydrated}
            className={styles.desktopOnly}
          />
        ))}

        <ActionLink
          href="/cart"
          label="Cart"
          icon="bag"
          count={cartCount}
          isActive={isActivePath(pathname, '/cart')}
          showCount={isHydrated}
          className={styles.mobileOnly}
          onClick={closeMenu}
        />

        <button
          ref={toggleRef}
          type="button"
          className={styles.burger}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls={isMenuOpen ? menuId : undefined}
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={24} />
        </button>
      </div>

      {isMenuOpen && createPortal(menu, document.body)}
    </>
  );
}
