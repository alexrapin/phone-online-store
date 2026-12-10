'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Icon } from '@/components/Icon/Icon';
import { asset } from '@/lib/asset';

import styles from './HeroSlider.module.scss';

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
  theme: 'violet' | 'ocean' | 'sunset';
};

type Props = {
  slides: HeroSlide[];
};

const AUTOPLAY_MS = 6000;

export function HeroSlider({ slides }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const count = track.children.length;
    const target = (index + count) % count;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    track.scrollTo({
      left: target * track.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, []);

  // The active dot follows the real scroll position, so swipes,
  // trackpads and buttons all stay in sync.
  useEffect(() => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setActive(Math.round(track.scrollLeft / track.clientWidth));
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Autoplay: off for reduced motion, paused on hover/focus and while
  // the tab is hidden.
  useEffect(() => {
    if (isPaused) {
      return;
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (media.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        goTo(active + 1);
      }
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [active, isPaused, goTo]);

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          resume();
        }
      }}
      onTouchStart={pause}
    >
      <div ref={trackRef} className={styles.track}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${styles[slide.theme]}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={index !== active}
            inert={index !== active}
          >
            <div className={styles.content}>
              <p className={styles.eyebrow}>{slide.eyebrow}</p>
              <h2 className={styles.title}>{slide.title}</h2>
              <p className={styles.text}>{slide.text}</p>
              <Link href={slide.href} className={styles.cta}>
                {slide.cta}
                <Icon name="arrow-right" size={18} />
              </Link>
            </div>
            <div className={styles.visual}>
              <span className={styles.glow} aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(slide.image)}
                alt={slide.imageAlt}
                className={styles.image}
                width={400}
                height={400}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrow}
          onClick={() => goTo(active - 1)}
          aria-label="Previous slide"
        >
          <Icon name="chevron-left" size={20} />
        </button>

        <div className={styles.dots}>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`${styles.dot} ${index === active ? styles.dotActive : ''}`}
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === active ? 'true' : undefined}
            >
              {index === active && !isPaused && (
                <span className={styles.progress} key={active} />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={styles.arrow}
          onClick={() => goTo(active + 1)}
          aria-label="Next slide"
        >
          <Icon name="chevron-right" size={20} />
        </button>
      </div>
    </section>
  );
}
