export const SITE_NAME = 'Nice Gadgets';

export const SITE_URL = 'https://alexrapin.github.io/phone-online-store';

export const SITE_DESCRIPTION =
  'Nice Gadgets is a demo online store of Apple phones, tablets and accessories: fast catalog with sorting and search, detailed product pages, favourites and cart.';

/** Absolute URL of a page on the deployed site, e.g. `/phones` → `.../phones/`. */
export const absoluteUrl = (path: string) => {
  const clean = path.replace(/^\/+|\/+$/g, '');

  return clean ? `${SITE_URL}/${clean}/` : `${SITE_URL}/`;
};
