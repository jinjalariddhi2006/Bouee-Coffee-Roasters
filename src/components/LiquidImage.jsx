import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EDITORIAL_EASE } from './ScrollReveal';

const CREAM_BLOB = '58% 42% 46% 54% / 52% 48% 54% 46%';
const BEIGE_BLOB = '42% 58% 62% 38% / 44% 62% 38% 56%';

/**
 * Photographic frame with an organic, liquid entry: a cream blob thins away
 * while the photograph settles out of blur and scale. An optional parallax
 * drift is applied to an oversized inner plane, never the clipping frame.
 *
 * The frame is marked data-no-reveal so the global ImageReveal observer leaves
 * it alone — one reveal per photograph, no competing transitions.
 */
export function LiquidImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  parallax = 0,
  delay = 0,
  children,
}) {
  const frameRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [-parallax, parallax]);

  if (reduced) {
    return (
      <div
        ref={frameRef}
        data-no-reveal
        className={`relative overflow-hidden bg-[#E9DDCC] ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={frameRef}
      data-no-reveal
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative overflow-hidden bg-[#E9DDCC] ${className}`}
    >
      <motion.div
        className="absolute inset-[-8%]"
        style={parallax ? { y: drift } : undefined}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          variants={{
            hidden: { opacity: 0, scale: 1.14, filter: 'blur(14px)' },
            show: { opacity: 1, scale: 1, filter: 'blur(0px)' },
          }}
          transition={{ duration: 1.15, delay, ease: EDITORIAL_EASE }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>

      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { opacity: 1, scale: 1.02, rotate: -2 },
          show: { opacity: 0, scale: 1.55, rotate: 3 },
        }}
        transition={{ duration: 1.2, delay: delay + 0.04, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-[-35%] bg-[#F7F1E7]"
        style={{ borderRadius: CREAM_BLOB }}
      />

      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0.55, scale: 0.9 },
          show: { opacity: 0, scale: 1.3 },
        }}
        transition={{ duration: 0.95, delay: delay + 0.16, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-[-18%] bg-[#E9DDCC]"
        style={{ borderRadius: BEIGE_BLOB }}
      />

      {children}
    </motion.div>
  );
}
