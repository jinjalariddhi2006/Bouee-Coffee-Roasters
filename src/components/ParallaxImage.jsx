import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Photograph with a restrained scroll parallax. The image is oversized inside
 * the frame so movement never reveals an edge.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  range = 36,
  priority = false,
  children,
}) {
  const frameRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden bg-[#E9DDCC] ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        style={reduced ? undefined : { y }}
        className={`absolute left-0 top-[-10%] h-[120%] w-full object-cover ${imgClassName}`}
      />
      {children}
    </div>
  );
}
