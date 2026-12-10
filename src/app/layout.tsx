import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { asset } from '@/lib/asset';

import './globals.scss';

const mont = localFont({
  src: [
    { path: './fonts/Mont-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Mont-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/Mont-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-mont',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Nice Gadgets — phones, tablets and accessories',
    template: '%s | Nice Gadgets',
  },
  description:
    'Online store of Apple phones, tablets and accessories: catalog with sorting and search, product pages, favourites and cart.',
  icons: { icon: asset('/favicon.png') },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mont.variable}>
      <body>{children}</body>
    </html>
  );
}
