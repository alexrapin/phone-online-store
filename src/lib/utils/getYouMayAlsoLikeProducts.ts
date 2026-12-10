import { Product } from '@/types/product';

// FNV-1a: turns a string into a 32-bit seed.
const hashString = (value: string) => {
  let hash = 0x811c9dc5;

  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }

  return hash >>> 0;
};

// mulberry32: small deterministic PRNG.
const createRandom = (seed: number) => {
  let state = seed;

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/**
 * Picks recommendations for a product page. The result depends only on
 * the product id, so the server render and the client render always
 * match (the old version shuffled with Math.random and mutated the
 * source array). Other variants of the same model are skipped so the
 * list does not show the same phone in five colours.
 */
export const getYouMayAlsoLikeProducts = (
  products: Product[],
  seed: string,
  excludeIds: ReadonlySet<string>,
  limit = 12,
): Product[] => {
  const random = createRandom(hashString(seed));
  const pool = products.filter(({ itemId }) => !excludeIds.has(itemId));

  // Fisher–Yates on a copy.
  const shuffled = [...pool];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, limit);
};
