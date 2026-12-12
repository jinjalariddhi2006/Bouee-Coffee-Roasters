import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';

/**
 * 3D circular carousel of real Bouée photographs. Only the active frame is
 * upright; side frames recede into the ring. Autoplay pauses on hover.
 */
export function CircularCarousel({ items = [], className = '', tone = 'dark' }) {
  const [active, setActive] = useState(0);
  const [radius, setRadius] = useState(420);
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef(null);
  const reduced = useReducedMotion();

  const count = items.length;
  const step = count > 0 ? 360 / count : 0;
  const normalized = count > 0 ? ((active % count) + count) % count : 0;
  const current = items[normalized];

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setRadius(Math.max(200, Math.min(width * 0.44, 470)));
    });

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || count < 2) return undefined;
    const timer = window.setInterval(() => setActive((prev) => prev + 1), 5400);
    return () => window.clearInterval(timer);
  }, [count, paused, reduced]);

  if (!count) return null;

  const cardWidth = Math.round(Math.min(262, Math.max(168, radius * 0.58)));
  const cardHeight = Math.round(cardWidth * 1.3);
  const dark = tone === 'dark';

  const goTo = (index) => {
    const delta = (index - normalized + count) % count;
    setActive((prev) => prev + delta);
  };

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={viewportRef}
        className="relative h-[330px] overflow-hidden sm:h-[400px] lg:h-[460px]"
        style={{ perspective: '1500px', perspectiveOrigin: '50% 46%' }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: -active * step }}
          transition={{ duration: reduced ? 0 : 0.95, ease: EDITORIAL_EASE }}
        >
          {items.map((item, index) => {
            const isActive = index === normalized;

            return (
              <button
                type="button"
                key={item.title}
                onClick={() => goTo(index)}
                aria-current={isActive ? 'true' : 'false'}
                className="absolute left-1/2 top-1/2 block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66F51]"
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  marginLeft: -cardWidth / 2,
                  marginTop: -cardHeight / 2,
                  transform: `rotateY(${index * step}deg) translateZ(${radius}px)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transition: 'opacity .5s ease, filter .5s ease',
                  opacity: isActive ? 1 : 0.42,
                  filter: isActive ? 'none' : 'saturate(.7)',
                }}
              >
                <figure className="relative h-full w-full overflow-hidden border border-[#E9DDCC]/20 bg-[#38251E]">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/85 via-[#18100C]/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-3.5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#E9DDCC]/75">
                      {item.eyebrow}
                    </p>
                    <p className="mt-1 font-serif text-lg leading-tight text-[#FFFDF8]">
                      {item.title}
                    </p>
                  </figcaption>
                </figure>
              </button>
            );
          })}
        </motion.div>
      </div>

      <div
        className={`mt-6 grid gap-5 border-t pt-5 sm:grid-cols-[1fr_auto] sm:items-center ${
          dark ? 'border-[#E9DDCC]/15' : 'border-[#38251E]/12'
        }`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                dark ? 'text-[#C98A6B]' : 'text-[#9E5329]'
              }`}
            >
              {String(normalized + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <span className={`h-px w-8 ${dark ? 'bg-[#E9DDCC]/30' : 'bg-[#38251E]/20'}`} />
            <span
              className={`truncate font-mono text-[10px] uppercase tracking-[0.16em] ${
                dark ? 'text-[#E9DDCC]/65' : 'text-[#38251E]/70'
              }`}
            >
              {current?.eyebrow}
            </span>
          </div>
          <p
            className={`mt-2 font-serif text-2xl leading-tight sm:text-3xl ${
              dark ? 'text-[#FFFDF8]' : 'text-[#241914]'
            }`}
            aria-live="polite"
          >
            {current?.title}
          </p>
          <p
            className={`mt-1 max-w-md text-sm ${
              dark ? 'text-[#E9DDCC]/70' : 'text-[#38251E]/75'
            }`}
          >
            {current?.caption}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActive((prev) => prev - 1)}
            aria-label="Previous photograph"
            className={`grid h-11 w-11 place-items-center border transition-colors ${
              dark
                ? 'border-[#E9DDCC]/25 text-[#FFFDF8] hover:border-[#B66F51] hover:bg-[#B66F51]'
                : 'border-[#38251E]/20 text-[#38251E] hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#FFFDF8]'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center">
            {items.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to ${item.title}`}
                className="group grid h-6 w-6 place-items-center"
              >
                <span
                  className={`block h-1.5 transition-all duration-500 ${
                    index === normalized
                      ? dark
                        ? 'w-6 bg-[#B66F51]'
                        : 'w-6 bg-[#9E5329]'
                      : dark
                      ? 'w-1.5 bg-[#E9DDCC]/40 group-hover:bg-[#E9DDCC]/70'
                      : 'w-1.5 bg-[#38251E]/30 group-hover:bg-[#38251E]/60'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActive((prev) => prev + 1)}
            aria-label="Next photograph"
            className={`grid h-11 w-11 place-items-center border transition-colors ${
              dark
                ? 'border-[#E9DDCC]/25 text-[#FFFDF8] hover:border-[#B66F51] hover:bg-[#B66F51]'
                : 'border-[#38251E]/20 text-[#38251E] hover:border-[#38251E] hover:bg-[#38251E] hover:text-[#FFFDF8]'
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
