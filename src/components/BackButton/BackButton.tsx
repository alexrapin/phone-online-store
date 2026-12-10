'use client';

import { useRouter } from 'next/navigation';

import { Icon } from '@/components/Icon/Icon';
import { hasInAppHistory } from '@/lib/navigationHistory';

import styles from './BackButton.module.scss';

type Props = {
  /** Where to go when there is no previous page of this site. */
  fallbackHref: string;
};

export function BackButton({ fallbackHref }: Props) {
  const router = useRouter();

  const handleClick = () => {
    if (hasInAppHistory()) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button type="button" className={styles.back} onClick={handleClick}>
      <Icon name="arrow-left" size={16} />
      Back
    </button>
  );
}
