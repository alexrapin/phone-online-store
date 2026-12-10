import { Product } from '@/types/product';

export const getHotPricesProducts = (products: Product[]) => {
  return products.filter(
    ({ price, fullPrice }) => ((fullPrice - price) / fullPrice) * 100 >= 12,
  );
};
