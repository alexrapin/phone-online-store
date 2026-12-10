import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { Breadcrumbs } from '@/components/Breadcrumbs/Breadcrumbs';
import { Catalog, CatalogFallback } from '@/components/Catalog/Catalog';
import { CATEGORY_INFO } from '@/lib/categories';
import { CATEGORIES, getProductsByCategory, isCategory } from '@/lib/products';

import styles from './page.module.scss';

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map(category => ({ category }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[category]'>): Promise<Metadata> {
  const { category } = await params;

  if (!isCategory(category)) {
    return {};
  }

  const { title, description } = CATEGORY_INFO[category];

  return {
    title,
    description,
    alternates: { canonical: `/${category}/` },
    openGraph: { title, description, url: `/${category}/` },
  };
}

export default async function CategoryPage({
  params,
}: PageProps<'/[category]'>) {
  const { category } = await params;

  if (!isCategory(category)) {
    notFound();
  }

  const products = getProductsByCategory(category);
  const { title, label } = CATEGORY_INFO[category];

  return (
    <div className={`container ${styles.page}`}>
      <Breadcrumbs items={[{ label }]} />

      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.count}>{products.length} models</p>
      </header>

      <Suspense fallback={<CatalogFallback products={products} />}>
        <Catalog products={products} />
      </Suspense>
    </div>
  );
}
