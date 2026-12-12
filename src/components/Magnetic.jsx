import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/**
 * A restrained magnetic pull for key calls to action. The wrapper moves a few
 * pixels toward the pointer, never more than the strength allows, and springs
 * back the moment the pointer leaves. Disabled for touch and reduced motion.
 */
export function Magnetic({
  children,
  className = 'inline-flex',
  strength = 0.2,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 250, damping: 24, mass: 0.4 });

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const handleMove = (event) => {
    if (reduced || !canHover() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  return (
    <motion.div
      ref={ref}
      data-magnetic
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
      style={reduced ? undefined : { x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
