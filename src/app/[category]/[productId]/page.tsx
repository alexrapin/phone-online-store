import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BackButton } from '@/components/BackButton/BackButton';
import { Breadcrumbs } from '@/components/Breadcrumbs/Breadcrumbs';
import { Carousel } from '@/components/Carousel/Carousel';
import { Gallery } from '@/components/Gallery/Gallery';
import { ProductActions } from '@/components/ProductActions/ProductActions';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { CATEGORY_INFO } from '@/lib/categories';
import {
  CATEGORIES,
  getProductByItemId,
  getProductDetails,
  getProductDetailsList,
  getProductsByCategory,
  getVariantIds,
  isCategory,
} from '@/lib/products';
import { formatPrice } from '@/lib/utils/formatPrice';
import { getDiscountPercent } from '@/lib/utils/getDiscountPercent';
import { getNormalColor } from '@/lib/utils/getNormalColor';
import { getProductLink } from '@/lib/utils/getProductLink';
import { getYouMayAlsoLikeProducts } from '@/lib/utils/getYouMayAlsoLikeProducts';
import { SliderTitle, TechSpecs } from '@/types/product';

import styles from './page.module.scss';

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.flatMap(category =>
    getProductDetailsList(category).map(({ id }) => ({
      category,
      productId: id,
    })),
  );
}

const loadProduct = async (
  params: PageProps<'/[category]/[productId]'>['params'],
) => {
  const { category, productId } = await params;

  if (!isCategory(category)) {
    return null;
  }

  const details = getProductDetails(category, productId);
  const product = getProductByItemId(productId);

  return details && product ? { category, details, product } : null;
};

const toDescription = (text: string) =>
  text.length > 155 ? `${text.slice(0, 152).trimEnd()}…` : text;

export async function generateMetadata({
  params,
}: PageProps<'/[category]/[productId]'>): Promise<Metadata> {
  const data = await loadProduct(params);

  if (!data) {
    return {};
  }

  const { category, details, product } = data;
  const url = `/${category}/${details.id}/`;
  const description = toDescription(
    `${details.name} for ${formatPrice(product.price)} at Nice Gadgets. ${details.description[0]?.text[0] ?? ''}`,
  );

  return {
    title: details.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title: details.name,
      description,
      url,
      images: details.images[0]
        ? [{ url: `/${details.images[0]}`, alt: details.name }]
        : undefined,
    },
  };
}

// "spacegray" → "Space gray", "sierrablue" → "Sierra blue"
const formatColorName = (color: string) => {
  const spaced = color.replace(
    /([a-z])(gray|grey|blue|green|black|gold)$/i,
    '$1 $2',
  );

  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

export default async function ProductPage({
  params,
}: PageProps<'/[category]/[productId]'>) {
  const data = await loadProduct(params);

  if (!data) {
    notFound();
  }

  const { category, details, product } = data;
  const {
    id,
    name,
    namespaceId,
    images,
    color,
    colorsAvailable,
    capacity,
    capacityAvailable,
    description,
  } = details;
  // Prices come from the product list, the same source as cards, cart
  // and sorting: the detail files disagree for ~50 items.
  const { price, fullPrice } = product;
  const discount = getDiscountPercent(fullPrice, price);
  const categoryInfo = CATEGORY_INFO[category];
  const capacityLabel =
    category === 'accessories' ? 'Select size' : 'Select capacity';

  const shortSpecs = [
    { title: TechSpecs.Screen, value: details.screen },
    { title: TechSpecs.Resolution, value: details.resolution },
    { title: TechSpecs.Processor, value: details.processor },
    { title: TechSpecs.RAM, value: details.ram },
  ];

  const techSpecs = [
    ...shortSpecs,
    { title: TechSpecs.Built, value: capacity },
    { title: TechSpecs.Camera, value: details.camera },
    { title: TechSpecs.Zoom, value: details.zoom },
    { title: TechSpecs.Cell, value: details.cell.join(', ') },
  ].filter(spec => spec.value);

  const recommended = getYouMayAlsoLikeProducts(
    getProductsByCategory(category),
    id,
    getVariantIds(category, namespaceId),
  );

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.topBar}>
        <Breadcrumbs
          items={[
            { label: categoryInfo.label, href: `/${category}` },
            { label: name },
          ]}
        />
        <BackButton fallbackHref={`/${category}`} />
      </div>

      <h1 className={styles.title}>{name}</h1>

      <section className={styles.main} aria-label="Product overview">
        <Gallery key={id} images={images} name={name} />

        <div className={styles.panel}>
          <div className={styles.option}>
            <div className={styles.optionHeader}>
              <h2 className={styles.optionTitle}>Available colours</h2>
              <span className={styles.itemId}>ID: {product.id}</span>
            </div>
            <ul className={styles.colors}>
              {colorsAvailable.map(currentColor => {
                const isActive = currentColor === color;
                const label = formatColorName(currentColor);

                return (
                  <li key={currentColor}>
                    <Link
                      href={
                        getProductLink(
                          category,
                          namespaceId,
                          currentColor,
                          capacity,
                        ) || '#'
                      }
                      className={`${styles.color} ${isActive ? styles.colorActive : ''}`}
                      aria-label={`Colour: ${label}`}
                      aria-current={isActive ? 'true' : undefined}
                      title={label}
                      scroll={false}
                    >
                      <span
                        className={styles.swatch}
                        style={{
                          backgroundColor: getNormalColor(currentColor),
                        }}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.option}>
            <h2 className={styles.optionTitle}>{capacityLabel}</h2>
            <ul className={styles.capacities}>
              {capacityAvailable.map(currentCapacity => {
                const isActive = currentCapacity === capacity;

                return (
                  <li key={currentCapacity}>
                    <Link
                      href={
                        getProductLink(
                          category,
                          namespaceId,
                          color,
                          currentCapacity,
                        ) || '#'
                      }
                      className={`${styles.capacity} ${isActive ? styles.capacityActive : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      scroll={false}
                    >
                      {currentCapacity.replace(/(\d)([A-Z])/, '$1 $2')}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.buy}>
            <p className={styles.price}>
              <span className={styles.priceCurrent}>{formatPrice(price)}</span>
              {discount > 0 && (
                <>
                  <s className={styles.priceOld}>
                    <span className="visually-hidden">Regular price </span>
                    {formatPrice(fullPrice)}
                  </s>
                  <span className={styles.discount}>Save {discount}%</span>
                </>
              )}
            </p>
            <ProductActions product={product} size="lg" />
          </div>

          <dl className={styles.shortSpecs}>
            {shortSpecs.map(({ title, value }) => (
              <div key={title} className={styles.specRow}>
                <dt>{title}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className={styles.details}>
        <section className={styles.about} aria-labelledby="about-title">
          <h2 id="about-title" className={styles.sectionTitle}>
            About
          </h2>
          {description.map(section => (
            <article key={section.title} className={styles.aboutBlock}>
              <h3 className={styles.aboutTitle}>{section.title}</h3>
              {section.text.map((paragraph, index) => (
                <p key={index} className={styles.aboutText}>
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </section>

        <section className={styles.specs} aria-labelledby="specs-title">
          <h2 id="specs-title" className={styles.sectionTitle}>
            Tech specs
          </h2>
          <dl className={styles.specList}>
            {techSpecs.map(({ title, value }) => (
              <div key={title} className={styles.specRow}>
                <dt>{title}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {recommended.length > 0 && (
        <Carousel title={SliderTitle.YouMayAlsoLike}>
          {recommended.map(item => (
            <li key={item.id}>
              <ProductCard product={item} />
            </li>
          ))}
        </Carousel>
      )}
    </div>
  );
}
