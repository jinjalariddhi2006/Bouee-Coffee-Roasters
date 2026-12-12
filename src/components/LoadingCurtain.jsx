import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BoueeLogo } from './BoueeLogo';

const STORAGE_KEY = 'bouee-intro-seen';

/**
 * One-time editorial curtain on first visit in a session. Kept short so it
 * frames the first paint rather than delaying it.
 */
export function LoadingCurtain() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* session storage is optional */
      }
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [visible]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="curtain"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#241914] px-6 text-[#F7F1E7]"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BoueeLogo variant="light" className="h-14 w-auto" />
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-[#E9DDCC]/60">
              Piplod · Surat
            </p>
          </motion.div>

          <div className="mt-12 h-px w-40 overflow-hidden bg-[#E9DDCC]/15">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="block h-full w-full origin-left bg-[#B66F51]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
