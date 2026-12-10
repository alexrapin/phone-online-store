import { useId } from 'react';

import { Icon } from '@/components/Icon/Icon';

import styles from './SelectField.module.scss';

type Option = { value: string; label: string };

type Props = {
  label: string;
  value: string;
  options: readonly Option[];
  onChange?: (value: string) => void;
  disabled?: boolean;
};

// A native <select>: full keyboard and screen reader support for free,
// and the platform picker on phones.
export function SelectField({
  label,
  value,
  options,
  onChange,
  disabled,
}: Props) {
  const id = useId();

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <div className={styles.control}>
        <select
          id={id}
          className={styles.select}
          value={value}
          onChange={event => onChange?.(event.target.value)}
          disabled={disabled}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" size={18} className={styles.chevron} />
      </div>
    </div>
  );
}
