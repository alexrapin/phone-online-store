import { PageTitles, ProductCategory } from '@/types/product';

type CategoryInfo = {
  title: PageTitles;
  /** Short label for breadcrumbs. */
  label: string;
  description: string;
};

export const CATEGORY_INFO: Record<ProductCategory, CategoryInfo> = {
  [ProductCategory.Phones]: {
    title: PageTitles.Phones,
    label: 'Phones',
    description:
      'Shop Apple iPhones at Nice Gadgets: from iPhone 7 to iPhone 14 Pro. Compare prices, memory and colours, sort by price or release date.',
  },
  [ProductCategory.Tablets]: {
    title: PageTitles.Tablets,
    label: 'Tablets',
    description:
      'Apple iPad, iPad mini, iPad Air and iPad Pro at Nice Gadgets. Compare screens, memory and prices in one place.',
  },
  [ProductCategory.Accessories]: {
    title: PageTitles.Accessories,
    label: 'Accessories',
    description:
      'Apple Watch models and accessories at Nice Gadgets. Pick the size and colour you like and compare prices.',
  },
};
