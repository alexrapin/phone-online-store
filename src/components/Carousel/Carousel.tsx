'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

import { Icon } from '@/components/Icon/Icon';

import styles from './Carousel.module.scss';

type Props = {
  title: string;
  /** Optional "See all" link next to the title. */
  link?: { href: string; label: string };
  /** `<li>` elements, one per slide. */
  children: React.ReactNode;
};

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Horizontal product slider without libraries: native scrolling with
 * CSS scroll-snap (so touch swipe and trackpads just work) plus
 * previous/next buttons that scroll by one visible "page".
 */
export function Carousel({ title, link, children }: Props) {
  const titleId = useId();
  const trackId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateButtons = useCallback(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const maxScroll = track.scrollWidth - track.clientWidth;

    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateButtons);
    };
    const observer = new ResizeObserver(onScroll);

    updateButtons();
    track.addEventListener('scroll', onScroll, { passive: true });
    observer.observe(track);

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, [updateButtons]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const firstSlide = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const slideWidth = firstSlide ? firstSlide.offsetWidth + gap : 0;
    const perPage = slideWidth
      ? Math.max(1, Math.floor((track.clientWidth + gap) / slideWidth))
      : 1;

    track.scrollBy({
      left: direction * perPage * slideWidth,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <section className={styles.carousel} aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>

        <div className={styles.controls}>
          {link && (
            <Link href={link.href} className={styles.seeAll}>
              {link.label}
            </Link>
          )}
          <button
            type="button"
            className={styles.button}
            onClick={() => scrollByPage(-1)}
            disabled={!canScrollPrev}
            aria-controls={trackId}
            aria-label={`Previous: ${title}`}
          >
            <Icon name="chevron-left" size={20} />
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={() => scrollByPage(1)}
            disabled={!canScrollNext}
            aria-controls={trackId}
            aria-label={`Next: ${title}`}
          >
            <Icon name="chevron-right" size={20} />
          </button>
        </div>
      </div>

      <ul id={trackId} ref={trackRef} className={styles.track}>
        {children}
      </ul>
    </section>
  );
}
