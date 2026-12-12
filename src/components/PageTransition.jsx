import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDITORIAL_EASE } from './ScrollReveal';

export function usePageMeta(title, description) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

export function PageTransition({ children, title, description }) {
  usePageMeta(title, description);
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <motion.main
      className="min-h-screen"
      initial={{ opacity: 0.96, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0.96, y: -4 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.main>
  );
}
