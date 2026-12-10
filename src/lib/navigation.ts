export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/phones', label: 'Phones' },
  { href: '/tablets', label: 'Tablets' },
  { href: '/accessories', label: 'Accessories' },
] as const;

/** `/phones/` → `/phones`, keeps `/` as is. */
export const normalizePath = (pathname: string | null): string => {
  if (!pathname || pathname === '/') {
    return '/';
  }

  return pathname.replace(/\/+$/, '');
};

export const isActivePath = (pathname: string | null, href: string) => {
  const path = normalizePath(pathname);

  return href === '/'
    ? path === '/'
    : path === href || path.startsWith(`${href}/`);
};
