import { Product, ProductCategory } from '@/types/product';

export const getProductsByCategory = (
  products: Product[],
  currentCategory?: ProductCategory | string,
) => {
  return products.filter(({ category }) =>
    currentCategory ? category === currentCategory : true,
  );
};
