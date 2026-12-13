import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';

const MENU_GROUPS = [
  {
    id: 'coffee-house',
    label: 'Specialty & Espresso',
    categoryIds: ['specialty-coffee', 'hot-coffee', 'cold-coffee'],
  },
  {
    id: 'matcha-coolers',
    label: 'Matcha & Coolers',
    categoryIds: ['matcha', 'beverages'],
  },
  {
    id: 'morning-bowls',
    label: 'Breakfast & Bowls',
    categoryIds: ['breakfast', 'smoothie-bowls'],
  },
  {
    id: 'bakery-plates',
    label: 'Bakery & Plates',
    categoryIds: ['croissants', 'small-plates'],
  },
  {
    id: 'pasta-pizza',
    label: 'Pasta & Pizza',
    categoryIds: ['pasta', 'pizza'],
  },
  {
    id: 'burgers-sweets',
    label: 'Burgers & Sweets',
    categoryIds: ['burgers-mains', 'desserts'],
  },
  {
    id: 'whole-beans',
    label: 'Whole Beans',
    categoryIds: ['roastery-beans'],
  },
];

const splashColors = ['#4B2D22', '#7C4B33', '#9E5329', '#5A3A2E'];
const MAX_ITEMS_PER_CARD = 3;
const AUTO_ADVANCE_MS = 3000;

function MenuDishMedallion({ item, index, compact = false }) {
  const [hovered, setHovered] = useState(false);
  const hasSecondary = Boolean(item.secondaryImage);
  const splashColor = splashColors[index % splashColors.length];

  return (
    <div
      className={`relative mx-auto flex shrink-0 flex-col items-center ${
        compact ? 'w-20' : 'w-24 sm:w-28'
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`relative flex items-center justify-center ${
          compact ? 'h-16 w-16' : 'h-20 w-20 sm:h-24 sm:w-24'
        }`}
      >
        <svg
          viewBox="0 0 200 200"
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-10%] h-[120%] w-[120%] transition-transform duration-700 ease-out group-hover/item:rotate-6 group-hover/item:scale-[1.04]"
        >
          <path
            d="M44.5,-61.6C57.1,-53.2,66.4,-39.5,72.4,-24.3C78.4,-9.1,81.1,7.7,76.4,22.4C71.7,37.1,59.7,49.8,45.6,59.6C31.5,69.4,15.8,76.3,-0.8,77.4C-17.4,78.5,-34.8,73.7,-48.9,63.7C-63,53.7,-73.8,38.4,-77.5,21.8C-81.2,5.2,-77.8,-12.8,-69.9,-27.9C-62,-43,-49.6,-55.2,-35.8,-63.2C-22,-71.2,-6.9,-75,6.8,-84.4C20.5,-93.8,31.9,-70,44.5,-61.6Z"
            transform="translate(100 100)"
            fill={splashColor}
            fillOpacity="0.16"
          />
        </svg>

        <div
          data-no-reveal
          className={`relative overflow-hidden rounded-full border-2 border-[#FFFDF8] bg-[#E9DDCC] shadow-[0_10px_22px_-12px_rgba(36,25,20,0.45)] ${
            compact ? 'h-14 w-14' : 'h-16 w-16 sm:h-20 sm:w-20'
          }`}
        >
          {item.image && (
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                hasSecondary && hovered
                  ? 'scale-105 opacity-0'
                  : 'scale-100 opacity-100 group-hover/item:scale-[1.06]'
              }`}
            />
          )}
          {hasSecondary && (
            <img
              src={item.secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                hovered ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
              }`}
            />
          )}
        </div>
      </div>

      {item.badge && !compact && (
        <span className="-mt-2.5 relative z-10 max-w-full truncate rounded-full bg-[#241914] px-2 py-0.5 font-mono text-[6.5px] font-semibold uppercase tracking-[0.12em] text-[#FFFDF8] shadow-sm">
          {item.badge}
        </span>
      )}
    </div>
  );
}

function MenuBookRow({ item, index, compact = false }) {
  const flipped = index % 2 === 1;

  return (
    <div className={`group/item ${compact ? 'py-2.5' : 'py-3 sm:py-3.5'}`}>
      <div
        className={`flex items-center gap-3.5 sm:gap-5 ${
          flipped ? 'flex-row-reverse' : ''
        }`}
      >
        <MenuDishMedallion item={item} index={index} compact={compact} />

        <div className={`min-w-0 flex-1 ${flipped ? 'text-right' : 'text-left'}`}>
          <div
            className={`flex items-baseline justify-between gap-2.5 ${
              flipped ? 'flex-row-reverse' : ''
            }`}
          >
            <h3
              className={`truncate font-serif font-semibold leading-tight text-[#241914] transition-colors duration-300 group-hover/item:text-[#9E5329] ${
                compact ? 'text-base' : 'text-lg sm:text-[1.25rem]'
              }`}
            >
              {item.name}
            </h3>

            <span
              className={`shrink-0 font-sans font-semibold text-[#241914] ${
                compact ? 'text-xs' : 'text-sm sm:text-base'
              }`}
            >
              ₹{typeof item.priceINR === 'number' ? item.priceINR.toLocaleString('en-IN') : '—'}
            </span>
          </div>

          <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-[#38251E]/68 sm:text-xs">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function MenuCardSheet({ card, orderIndex, totalCount, isCenter = false, onClick }) {
  const groupTag =
    MENU_GROUPS.find((g) => g.categoryIds.includes(card.categoryId))?.label || card.shortLabel;

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#FFFDF8] transition-all duration-500 ${
        isCenter
          ? 'min-h-[450px] border-[#38251E]/14 shadow-[0_22px_56px_-28px_rgba(36,25,20,0.28)] sm:h-[505px]'
          : 'h-[505px] cursor-pointer border-[#38251E]/10 opacity-45 hover:opacity-75'
      }`}
    >
      <div className={`flex h-full flex-col ${isCenter ? 'px-5 py-6 sm:px-8 sm:py-7' : 'px-5 py-6'}`}>
        {/* Fixed header */}
        <div className="shrink-0 text-center">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#9E5329]">
            {String(orderIndex + 1).padStart(2, '0')} · {groupTag}
            <span className="mx-1.5 text-[#B66F51]">+</span>
            {String(orderIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
          </p>

          <h2
            className={`mt-1.5 truncate font-serif font-normal leading-tight text-[#241914] ${
              isCenter ? 'text-2xl sm:text-[1.9rem]' : 'text-xl'
            }`}
          >
            {card.title}
          </h2>

          {card.subtitle && (
            <p className="mx-auto mt-1 line-clamp-1 max-w-md text-[11.5px] text-[#38251E]/65 sm:text-xs">
              {card.subtitle}
            </p>
          )}

          <div className="mx-auto mt-3.5 h-px w-20 bg-[#38251E]/14" aria-hidden="true" />
        </div>

        {/* Evenly distributed items (all cards identical height) */}
        <div className="mt-2 flex flex-1 flex-col justify-evenly divide-y divide-[#38251E]/8 overflow-hidden">
          {card.items.map((item, idx) => (
            <MenuBookRow key={item.id} item={item} index={idx} compact={!isCenter} />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3-panel Menu Book Carousel:
 * - Uniform fixed card height across every card
 * - Fits cleanly inside the screen with zero horizontal/vertical overflow
 * - Auto-advances every 3 seconds (pauses on hover or toggle)
 */
export function MenuBook({ categories = [], activeCategoryId, onSelectCategory }) {
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  // Split categories into uniform pages of max 3 items so every card is identical height
  const cards = useMemo(() => {
    const built = [];
    categories.forEach((cat) => {
      const items = cat.items || [];
      if (items.length === 0) return;
      const pageCount = Math.ceil(items.length / MAX_ITEMS_PER_CARD);
      for (let p = 0; p < pageCount; p += 1) {
        const chunk = items.slice(p * MAX_ITEMS_PER_CARD, (p + 1) * MAX_ITEMS_PER_CARD);
        built.push({
          cardId: `${cat.id}__${p}`,
          categoryId: cat.id,
          shortLabel: cat.shortLabel,
          title: pageCount > 1 ? `${cat.label} · ${p === 0 ? 'I' : p === 1 ? 'II' : 'III'}` : cat.label,
          subtitle: cat.subtitle,
          items: chunk,
        });
      }
    });
    return built;
  }, [categories]);

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Sync card index when category is clicked from outside
  useEffect(() => {
    if (!activeCategoryId || cards.length === 0) return;
    const currentCard = cards[activeCardIndex];
    if (currentCard?.categoryId === activeCategoryId) return;
    const targetIdx = cards.findIndex((c) => c.categoryId === activeCategoryId);
    if (targetIdx >= 0) {
      setDirection(targetIdx >= activeCardIndex ? 1 : -1);
      setActiveCardIndex(targetIdx);
    }
  }, [activeCategoryId, cards, activeCardIndex]);

  const total = cards.length;
  const safeIndex = Math.min(activeCardIndex, Math.max(0, total - 1));

  const goToIndex = (nextIdx, dir) => {
    if (total === 0) return;
    const wrapped = (nextIdx + total) % total;
    setDirection(dir);
    setActiveCardIndex(wrapped);
    onSelectCategory?.(cards[wrapped].categoryId);
  };

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (paused || total <= 1) return undefined;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveCardIndex((prev) => {
        const next = (prev + 1) % total;
        onSelectCategory?.(cards[next].categoryId);
        return next;
      });
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, total, cards, onSelectCategory]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (event) => {
      if (
        document.activeElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        goToIndex(safeIndex + 1, 1);
      } else if (event.key === 'ArrowLeft') {
        goToIndex(safeIndex - 1, -1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (total === 0) return null;

  const prevIdx = (safeIndex - 1 + total) % total;
  const nextIdx = (safeIndex + 1) % total;
  const prevCard = total > 1 ? cards[prevIdx] : null;
  const activeCard = cards[safeIndex];
  const nextCard = total > 1 ? cards[nextIdx] : null;

  const activeGroup = MENU_GROUPS.find((g) => g.categoryIds.includes(activeCard.categoryId));

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Grouped Category Filter Pills */}
      <div className="mx-auto mb-5 max-w-[1280px] px-4">
        <div className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
          {MENU_GROUPS.map((group) => {
            const isActive = activeGroup?.id === group.id;
            const targetIdx = cards.findIndex((c) => group.categoryIds.includes(c.categoryId));
            if (targetIdx < 0) return null;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => goToIndex(targetIdx, targetIdx >= safeIndex ? 1 : -1)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-tight transition-all duration-300 ${
                  isActive
                    ? 'border-[#241914] bg-[#241914] text-[#FFFDF8] shadow-sm'
                    : 'border-[#38251E]/15 bg-[#FFFDF8] text-[#38251E]/80 hover:border-[#38251E]/40 hover:text-[#241914]'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Card Carousel (bounded cleanly inside screen width) */}
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 px-3 sm:px-6 xl:grid-cols-[1fr_minmax(0,620px)_1fr] xl:gap-6">
        {/* Left peeking card */}
        <div className="hidden overflow-hidden xl:block">
          {prevCard && (
            <div className="origin-right scale-[0.92]">
              <MenuCardSheet
                card={prevCard}
                orderIndex={prevIdx}
                totalCount={total}
                onClick={() => goToIndex(prevIdx, -1)}
              />
            </div>
          )}
        </div>

        {/* Center active card with safely inset arrows */}
        <div className="relative mx-auto w-full max-w-[620px] px-1 sm:px-6">
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => goToIndex(safeIndex - 1, -1)}
                aria-label="Previous menu card"
                className="absolute left-0 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#38251E]/16 bg-[#FFFDF8]/95 text-[#38251E] shadow-md backdrop-blur transition-all duration-300 hover:scale-105 hover:border-[#241914] hover:bg-[#241914] hover:text-[#FFFDF8] sm:left-1 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => goToIndex(safeIndex + 1, 1)}
                aria-label="Next menu card"
                className="absolute right-0 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#38251E]/16 bg-[#FFFDF8]/95 text-[#38251E] shadow-md backdrop-blur transition-all duration-300 hover:scale-105 hover:border-[#241914] hover:bg-[#241914] hover:text-[#FFFDF8] sm:right-1 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeCard.cardId}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            >
              <MenuCardSheet
                card={activeCard}
                orderIndex={safeIndex}
                totalCount={total}
                isCenter
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right peeking card */}
        <div className="hidden overflow-hidden xl:block">
          {nextCard && (
            <div className="origin-left scale-[0.92]">
              <MenuCardSheet
                card={nextCard}
                orderIndex={nextIdx}
                totalCount={total}
                onClick={() => goToIndex(nextIdx, 1)}
              />
            </div>
          )}
        </div>
      </div>

      {/* Pagination Dash Bar + 3-second Autoplay Control */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 px-4">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {cards.map((card, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={card.cardId}
                type="button"
                onClick={() => goToIndex(idx, idx >= safeIndex ? 1 : -1)}
                aria-label={`Menu card ${idx + 1}: ${card.title}`}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                  active ? 'w-7 bg-[#38251E]/20' : 'w-1.5 bg-[#38251E]/20 hover:bg-[#38251E]/45'
                }`}
              >
                {active && (
                  <motion.span
                    key={`${card.cardId}-${paused}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paused ? 0.35 : 1 }}
                    transition={{
                      duration: paused ? 0.2 : AUTO_ADVANCE_MS / 1000,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 origin-left bg-[#241914]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume auto-advance' : 'Pause auto-advance'}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#38251E]/20 text-[#38251E]/70 transition-colors hover:border-[#241914] hover:text-[#241914]"
        >
          {paused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
        </button>
      </div>

      {/* Centered Two-Column Info Strip */}
      <div className="mx-auto mt-5 flex max-w-2xl flex-col items-center justify-center gap-2 border-y border-[#38251E]/10 px-6 py-3 text-center sm:flex-row sm:gap-10">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#38251E]/70">
          All prices are inclusive of taxes
        </span>
        <span className="hidden h-3.5 w-px bg-[#38251E]/16 sm:block" aria-hidden="true" />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#38251E]/70">
          Prepared fresh to order in Piplod
        </span>
      </div>
    </div>
  );
}
