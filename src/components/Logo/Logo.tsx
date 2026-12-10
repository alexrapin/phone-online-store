import Link from 'next/link';

import styles from './Logo.module.scss';

type Props = {
  className?: string;
};

export function Logo({ className }: Props) {
  return (
    <Link
      href="/"
      className={[styles.logo, className].filter(Boolean).join(' ')}
      aria-label="Nice Gadgets — home"
    >
      <svg
        className={styles.mark}
        viewBox="0 0 32 32"
        width="32"
        height="32"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="32" height="32" rx="9" fill="currentColor" />
        <path
          d="M10 22V10.5l12 11V10"
          fill="none"
          stroke="var(--color-on-accent)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.text}>
        Nice<span className={styles.accent}>Gadgets</span>
      </span>
    </Link>
  );
}
