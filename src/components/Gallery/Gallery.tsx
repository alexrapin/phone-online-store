'use client';

import { useEffect, useRef, useState } from 'react';

import { asset } from '@/lib/asset';

import styles from './Gallery.module.scss';

type Props = {
  images: string[];
  name: string;
};

/**
 * Product photos: a swipeable, scroll-snapped main view and thumbnails.
 * Thumbnails, arrow keys and swipes all move the same scroll position,
 * so there is a single source of truth.
 */
export function Gallery({ images, name }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setActive(Math.round(viewport.scrollLeft / viewport.clientWidth)),
      );
    };

    viewport.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener('scroll', onScroll);
    };
  }, []);

  const show = (index: number) => {
    const viewport = viewportRef.current;

    if (!viewport) {
      return;
    }

    const target = Math.max(0, Math.min(images.length - 1, index));
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    setActive(target);
    viewport.scrollTo({
      left: target * viewport.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(active - 1);
    }
  };

  if (images.length === 0) {
    return <div className={styles.empty}>No photos yet</div>;
  }

  return (
    <div className={styles.gallery}>
      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="region"
        aria-roledescription="gallery"
        aria-label={`${name} photos, use arrow keys to browse`}
        onKeyDown={handleKeyDown}
      >
        {images.map((src, index) => (
          <figure key={src} className={styles.slide}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(src)}
              alt={`${name}, photo ${index + 1} of ${images.length}`}
              className={styles.image}
              width={560}
              height={560}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
            />
          </figure>
        ))}
      </div>

      {images.length > 1 && (
        <ul className={styles.thumbs} aria-label="Choose photo">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                className={`${styles.thumb} ${index === active ? styles.thumbActive : ''}`}
                onClick={() => show(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === active ? 'true' : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(src)}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
