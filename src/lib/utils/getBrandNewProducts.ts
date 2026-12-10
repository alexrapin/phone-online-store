import { Product } from '@/types/product';

export const getBrandNewProducts = (products: Product[]) => {
  return products
    .filter(({ year }) => year === 2022)
    .sort((a, b) => b.fullPrice - a.fullPrice);
};
