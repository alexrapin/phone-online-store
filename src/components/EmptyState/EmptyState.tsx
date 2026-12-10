import Link from 'next/link';

import { Icon, IconName } from '@/components/Icon/Icon';

import styles from './EmptyState.module.scss';

type Props = {
  icon: IconName;
  title: string;
  text: React.ReactNode;
  action?: { href: string; label: string };
  secondaryAction?: { href: string; label: string };
  /** Use h1 when the empty state is the page's main content. */
  headingLevel?: 'h1' | 'h2';
  /** Large decorative code like "404". */
  code?: string;
};

export function EmptyState({
  icon,
  title,
  text,
  action,
  secondaryAction,
  headingLevel: Heading = 'h2',
  code,
}: Props) {
  return (
    <div className={styles.empty}>
      <div className={styles.art} aria-hidden="true">
        {code ? (
          <span className={styles.code}>{code}</span>
        ) : (
          <>
            <span className={styles.ring} />
            <span className={styles.ring} />
          </>
        )}
        <span className={styles.icon}>
          <Icon name={icon} size={36} />
        </span>
      </div>
      <Heading className={styles.title}>{title}</Heading>
      <p className={styles.text}>{text}</p>
      {(action || secondaryAction) && (
        <div className={styles.actions}>
          {action && (
            <Link href={action.href} className={styles.primary}>
              {action.label}
              <Icon name="arrow-right" size={18} />
            </Link>
          )}
          {secondaryAction && (
            <Link href={secondaryAction.href} className={styles.secondary}>
              {secondaryAction.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
