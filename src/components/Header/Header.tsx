import { HeaderNav } from '@/components/HeaderNav/HeaderNav';
import { Logo } from '@/components/Logo/Logo';

import styles from './Header.module.scss';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />
        <HeaderNav />
      </div>
    </header>
  );
}
