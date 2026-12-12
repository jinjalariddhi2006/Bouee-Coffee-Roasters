import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PriceDisplay } from './MenuItem';
import { EDITORIAL_EASE } from './ScrollReveal';

/**
 * A tactile, horizontally draggable edit of the signature menu. Mouse users can
 * pull the rail with the cursor, touch users get native momentum scrolling, and
 * the arrow controls keep it fully keyboard- and click-friendly.
 */
export function SignatureCarousel({ items = [], onSelectCategory }) {
  const railRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false, pointerId: null });
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const prefersReduced = useReducedMotion();

  const updateEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setEdges({
      start: rail.scrollLeft <= 2,
      end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const rail = railRef.current;
    if (!rail || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [updateEdges, items.length]);

  const scrollByCard = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector('[data-carousel-card]');
    const amount = card
      ? card.getBoundingClientRect().width + 16
      : rail.clientWidth * 0.8;
    rail.scrollBy({
      left: direction * amount,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startLeft: rail.scrollLeft,
      moved: false,
      pointerId: event.pointerId,
    };
  };

  const handlePointerMove = (event) => {
    const state = drag.current;
    const rail = railRef.current;
    if (!state.active || !rail) return;

    const delta = event.clientX - state.startX;
    if (!state.moved && Math.abs(delta) < 4) return;

    if (!state.moved) {
      state.moved = true;
      setDragging(true);
      rail.setPointerCapture?.(event.pointerId);
    }

    rail.scrollLeft = state.startLeft - delta;
    if (event.cancelable) event.preventDefault();
  };

  const endDrag = (event) => {
    const state = drag.current;
    if (!state.active) return;
    state.active = false;

    if (state.moved) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 120);
    }

    setDragging(false);
    const rail = railRef.current;
    if (rail?.hasPointerCapture?.(event.pointerId)) {
      rail.releasePointerCapture(event.pointerId);
    }
  };

  const handleCardClick = (event, category) => {
    if (suppressClick.current) {
      event.preventDefault();
      return;
    }
    onSelectCategory?.(category);
  };

  if (items.length < 3) return null;

  return (
    <section
      aria-labelledby="signature-carousel-title"
      className="border-b border-[#38251E]/12 bg-[#FFFDF8] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5 border-t border-[#38251E]/14 pt-5">
          <div>
            <p className="editorial-label text-[#9E5329]">Chosen at the bar</p>
            <h2
              id="signature-carousel-title"
              className="mt-3 font-serif text-2xl font-normal leading-tight text-[#241914] sm:text-3xl"
            >
              The signature <span className="italic text-[#9E5329]">pour</span>
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <p className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#38251E]/70 sm:block">
              Drag to explore
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={edges.start}
                aria-label="Previous signature items"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/20 text-[#38251E] transition-colors hover:border-[#9E5329] hover:text-[#9E5329] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#38251E]/20 disabled:hover:text-[#38251E]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={edges.end}
                aria-label="Next signature items"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/20 text-[#38251E] transition-colors hover:border-[#9E5329] hover:text-[#9E5329] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#38251E]/20 disabled:hover:text-[#38251E]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={railRef}
          data-drag-rail
          role="region"
          aria-label="Draggable carousel of signature menu items"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onDragStart={(event) => event.preventDefault()}
          onScroll={updateEdges}
          className={`drag-rail no-scrollbar mt-6 flex select-none gap-4 overflow-x-auto pb-2 outline-none focus-visible:ring-2 focus-visible:ring-[#B66F51] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFFDF8] ${
            dragging ? 'cursor-grabbing' : ''
          }`}
        >
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              data-carousel-card
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: Math.min(index * 0.045, 0.28),
                ease: EDITORIAL_EASE,
              }}
              className="w-[76vw] max-w-[310px] shrink-0 sm:w-[300px] lg:w-[318px]"
            >
              <button
                type="button"
                onClick={(event) => handleCardClick(event, item.category)}
                className="group block w-full text-left focus:outline-none"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9DDCC]" data-no-reveal>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.055]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/75 via-[#18100C]/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-3 top-3 font-mono text-[9px] tracking-[0.16em] text-[#FFFDF8]/85">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.isSignature && (
                    <span className="absolute right-3 top-3 border border-[#FFFDF8]/40 bg-[#241914]/45 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[#FFFDF8]">
                      Signature
                    </span>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#E9DDCC]/75">
                        {item.badge || 'From the café menu'}
                      </p>
                      <p className="mt-1 font-serif text-xl leading-tight text-[#FFFDF8]">
                        {item.name}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#FFFDF8]/35 text-[#FFFDF8] transition-colors duration-300 group-hover:border-[#B66F51] group-hover:bg-[#B66F51]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-normal leading-tight text-[#241914] transition-colors duration-300 group-hover:text-[#9E5329]">
                    {item.name}
                  </h3>
                  <PriceDisplay item={item} compact />
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#38251E]/72">
                  {item.description}
                </p>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
