import { useEffect } from 'react';

/**
 * Adds a smooth "wipe + scale" reveal to every photograph on the site.
 * Uses IntersectionObserver so it works for lazily-loaded images and images
 * that are mounted later (route changes, gallery filters, lightbox, tabs).
 */
export function ImageReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return undefined;

    const inViewport = (img) => {
      const rect = img.getBoundingClientRect();
      return rect.top < window.innerHeight * 1.05 && rect.bottom > -40 && rect.height > 0;
    };

    const revealNextFrame = (img) => {
      // Force the browser to paint the hidden state first so the transition plays.
      void img.offsetWidth;
      window.requestAnimationFrame(() => img.classList.add('is-revealed'));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -6% 0px' }
    );

    const register = () => {
      document.querySelectorAll('img').forEach((img) => {
        if (img.classList.contains('is-revealed')) return;
        if (img.closest('[data-no-reveal]')) return;

        img.classList.add('image-reveal');

        if (inViewport(img)) {
          revealNextFrame(img);
        } else {
          observer.observe(img);
        }
      });
    };

    register();

    const mutations = new MutationObserver((records) => {
      let shouldRegister = false;

      records.forEach((record) => {
        if (record.type === 'childList') {
          record.addedNodes.forEach((node) => {
            if (node.nodeType !== 1) return;
            if (node.tagName === 'IMG' || node.querySelector?.('img')) {
              shouldRegister = true;
            }
          });
          return;
        }

        // Replay the reveal whenever an image swaps its source (e.g. coffee tabs).
        if (record.attributeName === 'src' && record.target.tagName === 'IMG') {
          const img = record.target;
          if (img.closest('[data-no-reveal]')) return;
          img.classList.remove('is-revealed');
          img.classList.add('image-reveal');
          if (inViewport(img)) revealNextFrame(img);
          else observer.observe(img);
        }
      });

      if (shouldRegister) register();
    });

    mutations.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
