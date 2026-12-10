import { Product } from '@/types/product';

/**
 * Keeps the first product of every model + colour pair, so sliders don't
 * show the same phone four times with different storage sizes.
 * itemId looks like `<model>-<capacity>-<color>`.
 */
export const uniqueByModelColor = (products: Product[]): Product[] => {
  const seen = new Set<string>();

  return products.filter(({ itemId, capacity, color }) => {
    const model = itemId.split(`-${capacity.toLowerCase()}-`)[0];
    const key = `${model}|${color}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);

    return true;
  });
};
