import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';
import { pauseSmoothScroll, resumeSmoothScroll } from './SmoothScroll';

export function ImageLightbox({ items, activeIndex, onClose, onNavigate }) {
  const prefersReduced = useReducedMotion();
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const item = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;
    pauseSmoothScroll();
    return () => resumeSmoothScroll();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241914]/94 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-5xl overflow-hidden border border-[#E9DDCC]/15 bg-[#241914] text-[#FFFDF8] lg:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#E9DDCC]/25 bg-[#241914]/85 text-[#FFFDF8] transition hover:border-[#B66F51] hover:bg-[#B66F51]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left / Top Photograph */}
            <div className="relative flex max-h-[60vh] items-center justify-center bg-[#18100C] lg:col-span-8 lg:max-h-[84vh]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={item.localPath}
                  src={item.localPath}
                  alt={item.title}
                  initial={prefersReduced ? false : { opacity: 0, x: 14, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: -10, scale: 1.01 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="max-h-[58vh] w-auto max-w-full object-contain lg:max-h-[82vh]"
                />
              </AnimatePresence>

              {/* Prev / Next Controls */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 border border-[#E9DDCC]/25 bg-[#241914]/80 p-2.5 text-[#FFFDF8] transition hover:border-[#B66F51] hover:bg-[#B66F51]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 border border-[#E9DDCC]/25 bg-[#241914]/80 p-2.5 text-[#FFFDF8] transition hover:border-[#B66F51] hover:bg-[#B66F51]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Right Caption & Metadata */}
            <div className="flex flex-col justify-between p-6 lg:col-span-4 lg:p-8">
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C98A6B]">
                  <span>{item.galleryGroup}</span>
                  <span>·</span>
                  <span>
                    {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl font-normal text-[#FFFDF8]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#E9DDCC]/80">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#E9DDCC]/15 pt-5 text-xs text-[#E9DDCC]/65">
                {item.width && item.height && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Archive Frame · {item.width} × {item.height} px
                  </p>
                )}
                {item.instagramPostUrl && (
                  <a
                    href={item.instagramPostUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#E9DDCC]/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFDF8] transition hover:border-[#B66F51] hover:bg-[#B66F51]"
                  >
                    <span>View on @boueecoffeeroasters</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
