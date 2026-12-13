import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';
import { SectionHeading } from './SectionHeading';

const signatureBrews = [
  {
    id: 'orange-cold-brew',
    label: 'Orange Cold Brew',
    priceINR: 290,
    category: 'Bestseller · 20-hour fermented',
    headline: 'Bright citrus lifted over bold, slow-steeped coffee.',
    description:
      'Steeped unhurried for twenty hours in chilled water, then poured over freshly squeezed orange juice and crystal ice. Smooth, bright, and unequivocally Surat’s favourite Bouée signature.',
    notes: ['20-hour steep', 'Fresh orange juice', 'Balanced acidity'],
    image: '/assets/coffee/orange-cold-brew.jpg',
    secondaryImage: '/assets/coffee/cold-brew-table.jpg',
  },
  {
    id: 'dutch-coffee',
    label: 'Dutch Coffee',
    priceINR: 310,
    category: '9-hour slow ice drip',
    headline: 'Nine hours. Hundreds of drips. One syrupy cup.',
    description:
      'Cold water drips drop by drop across freshly ground single-origin coffee inside our glass Dutch tower — coaxing liqueur-like sweetness and zero bitterness.',
    notes: ['9-hour ice drip', 'Velvet body', 'Served over rock ice'],
    image: '/assets/coffee/dutch-coffee-tower.jpg',
    secondaryImage: '/assets/coffee/dutch-coffee-glass.jpg',
  },
  {
    id: 'tiramisu-latte',
    label: 'Tiramisu Latte',
    priceINR: 310,
    category: 'Signature espresso dessert',
    headline: 'Layered espresso, cocoa and velvety mascarpone cream.',
    description:
      'Freshly pulled house espresso folded beneath whipped cream and rich cocoa dust — tasting just like classic Italian tiramisu in an unhurried glass.',
    notes: ['House espresso', 'Whipped mascarpone', 'Cocoa dust'],
    image: '/assets/coffee/tiramisu-latte.jpg',
    secondaryImage: '/assets/coffee/tiramisu-latte-cream.jpg',
  },
  {
    id: 'sunlite-cold-brew',
    label: 'Sunlite Cold Brew',
    priceINR: 280,
    category: 'Apple juice & roastery brew',
    headline: 'Crisp cold brew meets bright pressed apple.',
    description:
      'Brewed with beans roasted days earlier in our Piplod roastery and layered over pressed apple juice for a sunny, tangy cold pour.',
    notes: ['Probat house roast', 'Pressed apple', 'Crisp finish'],
    image: '/assets/coffee/sunlite-cold-brew.jpg',
    secondaryImage: '/assets/coffee/barista-shaker-coldbrew.jpg',
  },
  {
    id: 'blueberry-matcha',
    label: 'Blueberry Matcha',
    priceINR: 330,
    category: 'Ceremonial matcha bar',
    headline: 'Earthy whisked matcha over house blueberry compote.',
    description:
      'Ceremonial-grade matcha whisked by hand and poured over cold milk and sweet blueberry compote — crafted for guests who savour calm balance.',
    notes: ['Ceremonial matcha', 'Blueberry compote', 'Cold milk'],
    image: '/assets/beverages/blueberry-matcha.jpg',
    secondaryImage: '/assets/beverages/mango-matcha.jpg',
  },
];

export function CoffeeShowcase() {
  const [activeId, setActiveId] = useState(signatureBrews[0].id);
  const prefersReduced = useReducedMotion();
  const active = signatureBrews.find((brew) => brew.id === activeId) || signatureBrews[0];
  const activeIndex = signatureBrews.findIndex((brew) => brew.id === active.id);

  return (
    <section className="relative overflow-hidden bg-[#241914] py-20 text-[#F7F1E7] lg:py-28">
      <div className="pointer-events-none absolute inset-0 paper-grain-dark opacity-50" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-16 select-none font-serif text-[16rem] font-light leading-none text-[#F7F1E7]/[0.03] lg:text-[26rem]"
      >
        02
      </span>

      <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            tone="light"
            eyebrow="02 · Signature Coffee"
            title="Brewed slow,"
            accent="poured intentional"
            description="Five pours that define the bar — each one built on time rather than shortcuts."
            className="max-w-2xl"
          />
          <Link
            to="/menu?category=specialty-coffee"
            className="group inline-flex items-center gap-2 self-start border-b border-[#E9DDCC]/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E9DDCC] transition-colors hover:border-[#B66F51] hover:text-[#B66F51] lg:self-auto"
          >
            <span>Full coffee menu</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Tasting selector */}
        <div className="no-scrollbar mt-10 flex gap-6 overflow-x-auto border-y border-[#F7F1E7]/12 py-4">
          {signatureBrews.map((brew, index) => {
            const isSelected = brew.id === activeId;
            return (
              <button
                key={brew.id}
                type="button"
                onClick={() => setActiveId(brew.id)}
                aria-pressed={isSelected}
                className={`group relative shrink-0 pb-1 text-left transition-colors ${
                  isSelected ? 'text-[#FFFDF8]' : 'text-[#E9DDCC]/60 hover:text-[#E9DDCC]/80'
                }`}
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-[8px] tracking-[0.1em] opacity-60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                    {brew.label}
                  </span>
                </span>
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#B66F51] transition-transform duration-500 ${
                    isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            {/* Photographs (medium landscape frames, not tall) */}
            <div className="grid items-center gap-3 sm:grid-cols-12 lg:col-span-6">
              <div className="overflow-hidden bg-[#38251E] sm:col-span-7">
                <div className="aspect-[4/3]">
                  <img
                    src={active.image}
                    alt={active.label}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out hover:scale-[1.035]"
                  />
                </div>
              </div>
              <div className="hidden flex-col justify-between sm:col-span-5 sm:flex">
                <div className="overflow-hidden bg-[#38251E]">
                  <div className="aspect-[4/3]">
                    <img
                      src={active.secondaryImage}
                      alt={`${active.label} detail`}
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out hover:scale-[1.035]"
                    />
                  </div>
                </div>
                <p className="mt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-[#E9DDCC]/60">
                  Frame {String(activeIndex + 1).padStart(2, '0')} / 05 · Shot at the Piplod bar
                </p>
              </div>
            </div>

            {/* Copy */}
            <div className="lg:col-span-6 lg:pl-4">
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#C98A6B]">
                <span className="h-px w-8 bg-[#B66F51]/60" />
                {active.category}
              </div>

              <h3 className="mt-4 font-serif text-3xl font-normal leading-[1.05] text-[#FFFDF8] sm:text-4xl">
                {active.headline}
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-[#E9DDCC]/78 sm:text-base">
                {active.description}
              </p>

              <div className="mt-7 divide-y divide-[#F7F1E7]/12 border-y border-[#F7F1E7]/12">
                {active.notes.map((note, index) => (
                  <div key={note} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#E9DDCC]/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-sm text-[#E9DDCC]/85">{note}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to="/menu?category=specialty-coffee"
                  className="group inline-flex items-center gap-2 bg-[#F7F1E7] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#241914] transition-colors hover:bg-[#B66F51] hover:text-[#FFFDF8]"
                >
                  Explore all brews
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="font-serif text-xl font-medium text-[#E9DDCC]">
                  ₹{active.priceINR.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
