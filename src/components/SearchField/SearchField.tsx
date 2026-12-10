'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { Icon } from '@/components/Icon/Icon';

import styles from './SearchField.module.scss';

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  /** Delay before onChange fires while typing. */
  debounceMs?: number;
  disabled?: boolean;
};

export function SearchField({
  value,
  onChange,
  placeholder = 'Search',
  label = 'Search',
  debounceMs = 400,
  disabled = false,
}: Props) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [syncedValue, setSyncedValue] = useState(value);
  const timerRef = useRef<number | undefined>(undefined);
  const onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  });

  // Follow outside changes (back/forward navigation, "Clear search").
  if (value !== syncedValue) {
    setSyncedValue(value);
    setDraft(value);
  }

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const commit = (next: string, delay: number) => {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => onChangeRef.current(next.trim()),
      delay,
    );
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
    commit(event.target.value, debounceMs);
  };

  const handleClear = () => {
    setDraft('');
    commit('', 0);
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <Icon name="search" size={18} className={styles.icon} />
      <input
        id={id}
        type="search"
        className={styles.input}
        value={draft}
        onChange={handleChange}
        onKeyDown={event => {
          if (event.key === 'Enter') {
            commit(draft, 0);
          }
        }}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        disabled={disabled}
      />
      {draft && (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label="Clear search"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}
