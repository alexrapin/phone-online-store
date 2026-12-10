import type { Metadata } from 'next';

import { Carousel } from '@/components/Carousel/Carousel';
import { Categories, CategoryTile } from '@/components/Categories/Categories';
import { HeroSlide, HeroSlider } from '@/components/HeroSlider/HeroSlider';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { getAllProducts, getCategoryCounts } from '@/lib/products';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';
import { getBrandNewProducts } from '@/lib/utils/getBrandNewProducts';
import { getDiscountPercent } from '@/lib/utils/getDiscountPercent';
import { getHotPricesProducts } from '@/lib/utils/getHotPricesProducts';
import { uniqueByModelColor } from '@/lib/utils/uniqueByModelColor';
import { ProductCategory, SliderTitle } from '@/types/product';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} — phones, tablets and accessories` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE_NAME} — phones, tablets and accessories`,
    description: SITE_DESCRIPTION,
    url: '/',
  },
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'iphone',
    eyebrow: 'New in store',
    title: 'iPhone 14 Pro',
    text: 'Dynamic Island, a 48 MP camera and the A16 Bionic chip. Pro, in every way.',
    cta: 'Shop iPhone',
    href: '/phones/apple-iphone-14-pro-128gb-spaceblack',
    image: 'img/phones/apple-iphone-14-pro/spaceblack/00.webp',
    imageAlt: 'Apple iPhone 14 Pro in space black',
    theme: 'violet',
  },
  {
    id: 'ipad',
    eyebrow: 'Tablets',
    title: 'iPad Pro 11″',
    text: 'The M1 chip, a Liquid Retina display and all-day battery life for work and play.',
    cta: 'Shop tablets',
    href: '/tablets',
    image: 'img/tablets/apple-ipad-pro-11-2021/spacegray/00.webp',
    imageAlt: 'Apple iPad Pro 11 inch in space gray',
    theme: 'ocean',
  },
  {
    id: 'watch',
    eyebrow: 'Accessories',
    title: 'Apple Watch Series 6',
    text: 'Blood oxygen app, always-on Retina display and a fresh palette of colours.',
    cta: 'Shop accessories',
    href: '/accessories',
    image: 'img/accessories/apple-watch-series-6/red/00.webp',
    imageAlt: 'Apple Watch Series 6 in red',
    theme: 'sunset',
  },
];

export default function HomePage() {
  const products = getAllProducts();
  const counts = getCategoryCounts();
  const brandNew = uniqueByModelColor(getBrandNewProducts(products));
  const hotPrices = uniqueByModelColor(
    [...getHotPricesProducts(products)].sort(
      (a, b) =>
        getDiscountPercent(b.fullPrice, b.price) -
          getDiscountPercent(a.fullPrice, a.price) ||
        b.fullPrice - a.fullPrice,
    ),
  );

  const categories: CategoryTile[] = [
    {
      href: '/phones',
      title: 'Mobile phones',
      count: counts[ProductCategory.Phones],
      image: 'img/phones/apple-iphone-14-pro/gold/00.webp',
      tone: 'violet',
    },
    {
      href: '/tablets',
      title: 'Tablets',
      count: counts[ProductCategory.Tablets],
      image: 'img/tablets/apple-ipad-pro-11-2021/silver/00.webp',
      tone: 'ocean',
    },
    {
      href: '/accessories',
      title: 'Accessories',
      count: counts[ProductCategory.Accessories],
      image: 'img/accessories/apple-watch-series-6/gold/00.webp',
      tone: 'sunset',
    },
  ];

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>
        Welcome to Nice Gadgets <span className={styles.titleAccent}>store!</span>
      </h1>

      <HeroSlider slides={HERO_SLIDES} />

      <Carousel
        title={SliderTitle.NewModels}
        link={{ href: '/phones?sort=Newest', label: 'See all phones' }}
      >
        {brandNew.map((product, index) => (
          <li key={product.id}>
            <ProductCard
              product={product}
              showFullPriceOnly
              priority={index < 4}
            />
          </li>
        ))}
      </Carousel>

      <Categories categories={categories} />

      <Carousel title={SliderTitle.HotPrices}>
        {hotPrices.map(product => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </Carousel>
    </div>
  );
}
