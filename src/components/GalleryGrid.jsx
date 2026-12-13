import React, { useMemo, useState } from 'react';
import { Expand, Pause, Play } from 'lucide-react';
import { ImageLightbox } from './ImageLightbox';

const GALLERY_GROUPS = [
  { id: 'All', label: 'All Frames' },
  { id: 'Food', label: 'Food' },
  { id: 'Interior', label: 'Interior' },
];

// Curated subset of signature Food & Interior frames (keeps the gallery focused and fast)
const CURATED_FOOD_IDS = [
  'avocado-burrata-croissant',
  'pillow-taco-overhead',
  'caramelised-onion-pasta',
  'truffle-pizza',
  'soya-kheema-pav',
  'mix-berry-smoothie-bowl',
];

const CURATED_INTERIOR_IDS = [
  'dining-room-interior',
  'outdoor-patio-seating',
  'cafe-counter-bakery',
  'barista-counter-overhead',
  'oak-table-floral',
  'bouee-architectural-sign',
];

function MarqueeRow({ rowItems, direction = 'rtl', paused = false, duration = 36, onOpen }) {
  if (!rowItems || rowItems.length === 0) return null;

  // Repeat items so the 50% track loop stays seamless at every viewport width
  const trackItems = [...rowItems, ...rowItems];

  return (
    <div className="group/row relative overflow-hidden py-1">
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F7F1E7] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F7F1E7] to-transparent sm:w-16"
      />

      <div
        className={`flex w-max gap-3.5 sm:gap-5 ${
          direction === 'rtl' ? 'bouee-stream-rtl' : 'bouee-stream-ltr'
        } ${paused ? 'bouee-stream-paused' : ''}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {trackItems.map((item, idx) => (
          <figure
            key={`${item.id}-${idx}`}
            className="group/card w-[210px] shrink-0 overflow-hidden border border-[#38251E]/12 bg-[#FFFDF8] p-1.5 shadow-[0_14px_32px_-24px_rgba(36,25,20,0.45)] transition-all duration-400 hover:-translate-y-1 hover:border-[#B66F51]/45 sm:w-[255px] lg:w-[290px]"
          >
            <button
              type="button"
              onClick={() => onOpen(item.id)}
              className="relative block aspect-[4/3] w-full overflow-hidden bg-[#E9DDCC] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66F51]"
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.localPath}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/80 via-[#18100C]/10 to-transparent opacity-0 transition-opacity duration-400 group-hover/card:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1 items-end justify-between gap-2 p-3 text-[#FFFDF8] opacity-0 transition-all duration-400 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                <div className="min-w-0">
                  <span className="font-mono text-[7.5px] uppercase tracking-[0.18em] text-[#E9DDCC]/85">
                    {item.galleryGroup}
                  </span>
                  <p className="mt-0.5 truncate font-serif text-base leading-tight sm:text-lg">
                    {item.title}
                  </p>
                </div>
                <span className="grid h-7 w-7 shrink-0 place-items-center border border-[#FFFDF8]/35 bg-[#241914]/55">
                  <Expand className="h-3 w-3" />
                </span>
              </div>
            </button>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function GalleryGrid({ items = [], initialGroup = 'All', showFilters = true }) {
  const safeInitial = GALLERY_GROUPS.some((g) => g.id === initialGroup) ? initialGroup : 'All';
  const [selectedGroup, setSelectedGroup] = useState(safeInitial);
  const [paused, setPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const { foodItems, interiorItems, curatedAll } = useMemo(() => {
    const byId = new Map(items.map((it) => [it.id, it]));
    const pick = (ids) => ids.map((id) => byId.get(id)).filter(Boolean);
    const food = pick(CURATED_FOOD_IDS);
    const interior = pick(CURATED_INTERIOR_IDS);
    return {
      foodItems: food,
      interiorItems: interior,
      curatedAll: [...food, ...interior],
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedGroup === 'Food') return foodItems;
    if (selectedGroup === 'Interior') return interiorItems;
    return curatedAll;
  }, [selectedGroup, foodItems, interiorItems, curatedAll]);

  const rowOne = useMemo(() => {
    if (selectedGroup === 'All') return foodItems;
    return filteredItems.slice(0, Math.ceil(filteredItems.length / 2));
  }, [selectedGroup, foodItems, filteredItems]);

  const rowTwo = useMemo(() => {
    if (selectedGroup === 'All') return interiorItems;
    return filteredItems.slice(Math.ceil(filteredItems.length / 2));
  }, [selectedGroup, interiorItems, filteredItems]);

  const countFor = (group) => {
    if (group === 'Food') return foodItems.length;
    if (group === 'Interior') return interiorItems.length;
    return curatedAll.length;
  };

  const openById = (id) => {
    const idx = filteredItems.findIndex((it) => it.id === id);
    if (idx >= 0) setLightboxIndex(idx);
  };

  return (
    <div>
      <style>{`
        @keyframes bouee-stream-rtl {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes bouee-stream-ltr {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .bouee-stream-rtl {
          animation-name: bouee-stream-rtl;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .bouee-stream-ltr {
          animation-name: bouee-stream-ltr;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .group\\/row:hover .bouee-stream-rtl,
        .group\\/row:hover .bouee-stream-ltr,
        .bouee-stream-paused {
          animation-play-state: paused;
        }
      `}</style>

      {showFilters && (
        <div className="mb-8 border-y border-[#38251E]/14">
          <div className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter photographs">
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
                    className={`rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                      active
                        ? 'border-[#241914] bg-[#241914] text-[#FFFDF8]'
                        : 'border-[#38251E]/18 bg-[#FFFDF8] text-[#38251E]/75 hover:border-[#38251E]/45 hover:text-[#241914]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <span className={`ml-2 font-mono text-[9px] ${active ? 'text-[#E9DDCC]' : 'text-[#9E5329]'}`}>
                      {String(countFor(group.id)).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/65">
                Hover to pause · Click to expand
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play gallery motion' : 'Pause gallery motion'}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#38251E]/20 bg-[#FFFDF8] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#38251E] transition-colors hover:border-[#241914] hover:bg-[#241914] hover:text-[#FFFDF8]"
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                <span>{paused ? 'Play' : 'Pause'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Limited 2-row continuous opposite-direction streams */}
      <div className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between px-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#38251E]/60">
            <span>{selectedGroup === 'Interior' ? 'Interior · Stream I' : 'Kitchen & Plates'}</span>
            <span>Moving Right → Left</span>
          </div>
          <MarqueeRow
            rowItems={rowOne}
            direction="rtl"
            paused={paused}
            duration={34}
            onOpen={openById}
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between px-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#38251E]/60">
            <span>{selectedGroup === 'Food' ? 'Kitchen & Plates · Stream II' : 'Rooms & Courtyard'}</span>
            <span>Moving Left → Right</span>
          </div>
          <MarqueeRow
            rowItems={rowTwo}
            direction="ltr"
            paused={paused}
            duration={38}
            onOpen={openById}
          />
        </div>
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
