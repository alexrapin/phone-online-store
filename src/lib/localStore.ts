// A tiny external store on top of localStorage for useSyncExternalStore.
//
// - Snapshots are cached by the raw string, so React gets the same
//   reference until the stored value really changes.
// - Writes notify subscribers in this tab; the `storage` event keeps
//   other open tabs in sync.
// - On the server (static export build) there is no localStorage:
//   callers pass a server snapshot instead.

type Listener = () => void;

const listeners = new Set<Listener>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

const parse = <T>(
  raw: string | null,
  fallback: T,
  isValid: (v: unknown) => v is T,
): T => {
  if (raw === null) {
    return fallback;
  }

  try {
    const value: unknown = JSON.parse(raw);

    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

export const readStore = <T>(
  key: string,
  fallback: T,
  isValid: (v: unknown) => v is T,
): T => {
  let raw: string | null = null;

  try {
    raw = window.localStorage.getItem(key);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies).
  }

  const cached = cache.get(key);

  if (cached && cached.raw === raw) {
    return cached.value as T;
  }

  const value = parse(raw, fallback, isValid);

  cache.set(key, { raw, value });

  return value;
};

export const writeStore = <T>(key: string, value: T) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or storage disabled: keep working in memory.
    cache.set(key, { raw: JSON.stringify(value), value });
  }

  listeners.forEach(listener => listener());
};

export const subscribeStore = (listener: Listener) => {
  listeners.add(listener);
  window.addEventListener('storage', listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
};
