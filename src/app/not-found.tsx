import type { Metadata } from 'next';

import { NotFoundContent } from '@/components/NotFoundContent/NotFoundContent';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container">
      <NotFoundContent />
    </div>
  );
}
