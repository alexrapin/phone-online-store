import { Product } from '@/types/product';

export const findProduct = (products: Product[], query: string): Product[] => {
  return products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );
};
