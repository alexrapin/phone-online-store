'use client';

import { Icon } from '@/components/Icon/Icon';

import styles from './BackToTop.module.scss';

export function BackToTop() {
  const handleClick = () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={styles.button} onClick={handleClick}>
      Back to top
      <span className={styles.icon}>
        <Icon name="chevron-up" size={18} />
      </span>
    </button>
  );
}
