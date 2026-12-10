import { Product } from '@/types/product';

export const getProductUrl = ({
  category,
  itemId,
}: Pick<Product, 'category' | 'itemId'>) => `/${category}/${itemId}`;
