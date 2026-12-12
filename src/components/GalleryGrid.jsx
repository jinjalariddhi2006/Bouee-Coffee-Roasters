import React, { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';
import { EDITORIAL_EASE } from './ScrollReveal';

/**
 * Gallery filters map onto the verified manifest groups. The Instagram archive
 * files all drinks under "Coffee", so we split beverages back out here without
 * touching the source data.
 */
const GALLERY_GROUPS = [
  { id: 'All', label: 'All Frames' },
  { id: 'Food', label: 'Food' },
  { id: 'Coffee', label: 'Coffee' },
  { id: 'Drinks', label: 'Drinks' },
  { id: 'Interior', label: 'Interior' },
  { id: 'Ambience', label: 'Ambience' },
];

function matchesGroup(item, group) {
  if (group === 'All') return true;
  if (group === 'Drinks') return item.category === 'beverages';
  if (group === 'Coffee') {
    return item.galleryGroup === 'Coffee' && item.category !== 'beverages';
  }
  if (group === 'Ambience') return item.galleryGroup === 'Café Experience';
  return item.galleryGroup === group;
}

export function GalleryGrid({ items, initialGroup = 'All', showFilters = true }) {
  const [selectedGroup, setSelectedGroup] = useState(initialGroup);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReduced = useReducedMotion();

  const cleanItems = useMemo(
    () => items.filter((item) => item.id !== 'crunchy-pomodoro' && item.localPath),
    [items]
  );

  const filteredItems = useMemo(
    () => cleanItems.filter((item) => matchesGroup(item, selectedGroup)),
    [cleanItems, selectedGroup]
  );

  const countFor = (group) => cleanItems.filter((item) => matchesGroup(item, group)).length;

  return (
    <div>
      {showFilters && (
        <div className="mb-10 border-y border-[#38251E]/14">
          <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar rail-fade flex gap-1 overflow-x-auto py-1" role="group" aria-label="Filter photographs">
              {GALLERY_GROUPS.map((group) => {
                const active = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => {
                      setSelectedGroup(group.id);
                      setLightboxIndex(null);
                    }}
                    aria-pressed={active}
                    className={`group relative shrink-0 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'text-[#241914]'
                        : 'text-[#38251E]/70 hover:text-[#241914]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <span
                      className={`ml-2 font-mono text-[9px] tracking-normal ${
                        active ? 'text-[#9E5329]' : 'text-[#38251E]/70'
                      }`}
                    >
                      {String(countFor(group.id)).padStart(2, '0')}
                    </span>
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-[#B66F51] transition-transform duration-500 ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-5 lg:justify-end">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
                {String(filteredItems.length).padStart(3, '0')} of{' '}
                {String(cleanItems.length).padStart(3, '0')} frames
              </p>
              <span className="hidden h-3 w-px bg-[#38251E]/20 sm:block" />
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
                Click to enlarge
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Editorial masonry — varying image heights, paper frames, quiet hover */}
      <div key={selectedGroup} className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3 lg:gap-6 lg:space-y-6">
        {filteredItems.map((item, idx) => (
          <motion.figure
            key={item.id}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{
              duration: 0.6,
              delay: Math.min((idx % 9) * 0.035, 0.28),
              ease: EDITORIAL_EASE,
            }}
            className="group relative mb-5 break-inside-avoid overflow-hidden border border-[#38251E]/12 bg-[#FFFDF8] p-2 shadow-[0_18px_40px_-34px_rgba(36,25,20,0.55)] transition-[box-shadow,border-color] duration-500 hover:border-[#B66F51]/35 hover:shadow-[0_26px_50px_-30px_rgba(36,25,20,0.45)] lg:mb-6"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block w-full overflow-hidden bg-[#E9DDCC] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66F51] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.localPath}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.045]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/80 via-[#18100C]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1.5 items-end justify-between gap-3 p-3.5 text-[#FFFDF8] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="min-w-0">
                  <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#E9DDCC]/80">
                    {item.galleryGroup === 'Café Experience' ? 'Ambience' : item.galleryGroup}
                  </span>
                  <p className="mt-0.5 truncate font-serif text-xl leading-tight">{item.title}</p>
                </div>
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#FFFDF8]/35 bg-[#241914]/50">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          </motion.figure>
        ))}
      </div>

      <ImageLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
