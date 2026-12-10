import 'server-only';

import fs from 'node:fs';
import path from 'node:path';

import accessories from '@/data/accessories.json';
import phones from '@/data/phones.json';
import products from '@/data/products.json';
import tablets from '@/data/tablets.json';
import { Product, ProductCategory, ProductDetails } from '@/types/product';

// All data is read at build time: the site is exported as static HTML,
// so these functions run only on the server during `next build`.

const PUBLIC_DIR = path.join(process.cwd(), 'public');

// A few gallery images listed in the source data do not exist on disk
// (e.g. some iPhone XR colours). Drop them so the gallery never shows
// a broken image.
const withExistingImages = (item: ProductDetails): ProductDetails => ({
  ...item,
  images: item.images.filter(src => fs.existsSync(path.join(PUBLIC_DIR, src))),
});

const detailsByCategory: Record<ProductCategory, ProductDetails[]> = {
  [ProductCategory.Phones]: (phones as ProductDetails[]).map(
    withExistingImages,
  ),
  [ProductCategory.Tablets]: (tablets as ProductDetails[]).map(
    withExistingImages,
  ),
  [ProductCategory.Accessories]: (accessories as ProductDetails[]).map(
    withExistingImages,
  ),
};

export const CATEGORIES = Object.values(ProductCategory);

export const isCategory = (value: string): value is ProductCategory =>
  (CATEGORIES as string[]).includes(value);

export const getAllProducts = (): Product[] => products as Product[];

export const getProductsByCategory = (category: ProductCategory): Product[] =>
  getAllProducts().filter(product => product.category === category);

export const getProductDetailsList = (
  category: ProductCategory,
): ProductDetails[] => detailsByCategory[category];

export const getProductDetails = (
  category: ProductCategory,
  id: string,
): ProductDetails | null =>
  detailsByCategory[category].find(item => item.id === id) ?? null;

export const getCategoryCounts = (): Record<ProductCategory, number> => ({
  [ProductCategory.Phones]: getProductsByCategory(ProductCategory.Phones)
    .length,
  [ProductCategory.Tablets]: getProductsByCategory(ProductCategory.Tablets)
    .length,
  [ProductCategory.Accessories]: getProductsByCategory(
    ProductCategory.Accessories,
  ).length,
});

export const getProductByItemId = (itemId: string): Product | null =>
  getAllProducts().find(product => product.itemId === itemId) ?? null;

/** Item ids of every colour/capacity variant of the same model. */
export const getVariantIds = (
  category: ProductCategory,
  namespaceId: string,
): Set<string> =>
  new Set(
    detailsByCategory[category]
      .filter(item => item.namespaceId === namespaceId)
      .map(item => item.id),
  );
