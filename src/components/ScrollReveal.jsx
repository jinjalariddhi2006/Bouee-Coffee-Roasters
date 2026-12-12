import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  once = true,
  amount = 0.05,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0.01, y: Math.min(y, 14) }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Photographic frame used across editorial layouts. The global ImageReveal
 * observer handles the entry animation, so this stays a plain wrapper and
 * avoids a second transform/clip on the same node.
 */
export function EditorialImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/5]',
  priority = false,
  delay = 0,
  children,
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#E9DDCC] ${aspectClassName} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover transition-transform duration-[900ms] ease-out will-change-transform group-hover:scale-[1.045] ${imgClassName}`}
      />
      {children}
    </div>
  );
}
