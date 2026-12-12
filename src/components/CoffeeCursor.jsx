import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]';

/**
 * Coffee-inspired pointer: a slow crema ring traces behind a small roast-amber
 * droplet. The ring widens over links and presses with the click.
 *
 * Only mounted for accurate, fine pointers at desktop widths, and never for
 * reduced-motion visitors. All movement is a single rAF loop and every listener
 * is removed on unmount.
 */
export function CoffeeCursor() {
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => setEnabled(fine.matches && !reduced.matches);

    sync();
    if (fine.addEventListener) {
      fine.addEventListener('change', sync);
      reduced.addEventListener('change', sync);
    } else {
      fine.addListener(sync);
      reduced.addListener(sync);
    }

    return () => {
      if (fine.removeEventListener) {
        fine.removeEventListener('change', sync);
        reduced.removeEventListener('change', sync);
      } else {
        fine.removeListener(sync);
        reduced.removeListener(sync);
      }
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!root || !ring || !dot) return undefined;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    let frame = 0;
    let visible = false;
    let state = 'idle';

    const setState = (next) => {
      if (next === state) return;
      state = next;
      root.dataset.state = next;
    };

    const show = () => {
      if (visible) return;
      visible = true;
      document.documentElement.classList.add('has-coffee-cursor');
      root.dataset.visible = 'true';
    };

    const hide = () => {
      if (!visible) return;
      visible = false;
      document.documentElement.classList.remove('has-coffee-cursor');
      root.dataset.visible = 'false';
    };

    const tick = () => {
      ringPos.x += (target.x - ringPos.x) * 0.17;
      ringPos.y += (target.y - ringPos.y) * 0.17;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };

    const handleMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;

      if (!visible) {
        ringPos.x = target.x;
        ringPos.y = target.y;
        show();
      }

      const element = event.target instanceof Element ? event.target : null;
      setState(element?.closest(INTERACTIVE_SELECTOR) ? 'hover' : 'idle');
    };

    const handleDown = () => setState('press');

    const handleUp = (event) => {
      const element = event.target instanceof Element ? event.target : null;
      setState(element?.closest(INTERACTIVE_SELECTOR) ? 'hover' : 'idle');
    };

    const handleOut = (event) => {
      if (!event.relatedTarget) hide();
    };

    const handleWindowBlur = () => hide();
    const handleVisibility = () => {
      if (document.hidden) hide();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('mouseout', handleOut);
    document.addEventListener('visibilitychange', handleVisibility);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('mouseout', handleOut);
      document.removeEventListener('visibilitychange', handleVisibility);
      document.documentElement.classList.remove('has-coffee-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="coffee-cursor"
      data-state="idle"
      data-visible="false"
    >
      <span ref={ringRef} className="coffee-cursor__ring">
        <span className="coffee-cursor__halo" />
      </span>
      <span ref={dotRef} className="coffee-cursor__dot" />
    </div>
  );
}
