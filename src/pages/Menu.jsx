import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search, X, Sparkles, Coffee, Info, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { MenuCategory } from '../components/MenuCategory';
import { ScrollReveal, EDITORIAL_EASE } from '../components/ScrollReveal';
import { BadgeSeal } from '../components/BadgeSeal';
import { Marquee } from '../components/Marquee';
import { SignatureCarousel } from '../components/SignatureCarousel';
import { menuCategories, menuItems } from '../data/menuData';

const quickSpotlights = [
  {
    id: 'orange-cold-brew',
    label: 'Bestseller brew',
    title: 'Orange Cold Brew',
    note: 'Twenty-hour steep · fresh orange',
    image: '/assets/coffee/orange-cold-brew.jpg',
    cat: 'specialty-coffee',
    span: 'sm:col-span-6 sm:row-span-2',
    aspect: 'aspect-[4/5] sm:h-full',
  },
  {
    id: 'avocado-burrata-croissant',
    label: 'Morning signature',
    title: 'Avocado Burrata Croissant',
    note: 'Laminated butter · soft burrata',
    image: '/assets/food/avocado-burrata-croissant.jpg',
    cat: 'croissants',
    span: 'sm:col-span-6',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'pillow-taco',
    label: 'Small plate',
    title: 'Pillow Taco',
    note: 'Crunchy avocado · house salsa',
    image: '/assets/food/pillow-taco-overhead.jpg',
    cat: 'small-plates',
    span: 'sm:col-span-3',
    aspect: 'aspect-square',
  },
  {
    id: 'truffle-pizza',
    label: 'Signature crust',
    title: 'Truffle Pizza',
    note: 'Airy fermented · truffle glaze',
    image: '/assets/food/truffle-pizza.jpg',
    cat: 'pizza',
    span: 'sm:col-span-3',
    aspect: 'aspect-square',
  },
];

const signatureCarouselItems = menuItems
  .filter((item) => item.isSignature && item.image)
  .slice(0, 10);

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(
    menuCategories.some((cat) => cat.id === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [signaturesOnly, setSignaturesOnly] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && menuCategories.some((cat) => cat.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleSelectCategory = (id) => {
    setSelectedCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (signaturesOnly && !item.isSignature) return false;
      if (!query) return true;
      const haystack = [
        item.name,
        item.description,
        item.dietary || '',
        item.badge || '',
        ...(item.tastingNotes || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery, signaturesOnly]);

  const activeCategoriesToRender = useMemo(
    () =>
      menuCategories
        .filter((cat) => cat.id !== 'all')
        .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
        .map((cat) => ({
          ...cat,
          items: filteredItems.filter((item) => item.category === cat.id),
        }))
        .filter((cat) => cat.items.length > 0),
    [filteredItems, selectedCategory]
  );

  const resetFilters = () => {
    handleSelectCategory('all');
    setSearchQuery('');
    setSignaturesOnly(false);
  };

  const isFiltering = selectedCategory !== 'all' || Boolean(searchQuery) || signaturesOnly;

  return (
    <PageTransition
      title="Menu — Bouée Coffee Roasters & Café, Surat"
      description="Explore Bouée's complete Piplod café menu: 9-hour Dutch coffee, 20-hour Orange Cold Brew, ceremonial matcha, croissants, smoothie bowls, tacos, pastas, pizzas, and freshly roasted beans."
    >
      {/* Masthead */}
      <section className="relative overflow-hidden paper-grain bg-[#F7F1E7] pb-12 pt-32 lg:pt-36">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-20 select-none font-serif text-[13rem] font-light leading-none text-[#38251E]/[0.04] sm:text-[20rem]"
        >
          MENU
        </span>

        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <ScrollReveal immediate className="lg:col-span-7">
              <p className="editorial-label text-[#9E5329]">Piplod Kitchen &amp; Roastery</p>
              <h1 className="type-hero mt-7 font-normal text-[#241914]">
                The
                <span className="italic text-[#9E5329]"> Menu</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#38251E]/75 sm:text-lg">
                From morning Rise &amp; Tide plates and flaky croissants to single-origin
                pour-overs, ceremonial matcha, wood-fired pizzas, and house-roasted beans.
                Brewed and baked in small batches, right here in Piplod.
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.08} className="lg:col-span-5">
              <div className="flex items-start justify-between gap-5 border-t border-[#38251E]/20 pt-5">
                <div className="max-w-sm">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B66F51]" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#241914]">
                        A note on pricing
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#38251E]/70">
                        In-café kitchen and bar prices are shown at the Piplod counter. Verified
                        INR pricing appears only where it is published for online retail coffee
                        bags.
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-[#38251E]/70">
                    Breakfast · 8–11 AM daily
                    <br />
                    Café · 8 AM – 12:30 AM
                  </p>
                </div>
                <BadgeSeal size={116} tone="dark" className="hidden shrink-0 sm:block" />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Spotlight mosaic */}
        {selectedCategory === 'all' && !searchQuery && !signaturesOnly && (
          <div className="relative mx-auto mt-12 max-w-[1480px] px-5 sm:px-8 lg:px-10">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#38251E]/70">
                The counter edit · four to start
              </p>
              <span className="h-px flex-1 bg-[#38251E]/12" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-4">
              {quickSpotlights.map((spot, index) => (
                <ScrollReveal
                  key={spot.id}
                  delay={index * 0.05}
                  className={`${spot.span} ${index === 0 ? 'col-span-2' : ''} h-full`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(spot.cat)}
                    className="group relative block h-full w-full overflow-hidden bg-[#E9DDCC] text-left"
                  >
                    <div className={`w-full overflow-hidden ${spot.aspect}`}>
                      <img
                        src={spot.image}
                        alt=""
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/80 via-[#18100C]/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#E9DDCC]/80">
                          {spot.label}
                        </p>
                        <p className="mt-1 font-serif text-xl leading-tight text-[#FFFDF8] sm:text-2xl">
                          {spot.title}
                        </p>
                        <p className="mt-1 hidden font-mono text-[8px] uppercase tracking-[0.14em] text-[#E9DDCC]/65 sm:block">
                          {spot.note}
                        </p>
                      </div>
                      <span className="mb-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#FFFDF8]/30 text-[#FFFDF8] transition-colors group-hover:border-[#B66F51] group-hover:bg-[#B66F51]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <span className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[9px] tracking-[0.16em] text-[#FFFDF8]/85">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="pointer-events-none absolute inset-0 z-[1] bg-[#B66F51]/0 transition-colors duration-500 group-hover:bg-[#B66F51]/10" />
                  </button>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-[#38251E]/14 pt-5">
              <p className="max-w-xl font-serif text-lg italic leading-snug text-[#38251E]/80 sm:text-xl">
                “Everything is made in-house — from the roast to the pasta — and finished the moment you order.”
              </p>
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#38251E]/70">
                <span>54 offerings</span>
                <span className="h-px w-6 bg-[#38251E]/25" />
                <span>14 counters</span>
              </div>
            </div>
          </div>
        )}
      </section>

      <SignatureCarousel
        items={signatureCarouselItems}
        onSelectCategory={handleSelectCategory}
      />

      {/* Sticky filter rail */}
      <div className="sticky top-[60px] z-20 border-y border-[#38251E]/12 bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-2.5 py-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-5 overflow-x-auto py-1">
              {menuCategories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`group relative shrink-0 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active ? 'text-[#241914]' : 'text-[#38251E]/70 hover:text-[#241914]'
                    }`}
                  >
                    {cat.shortLabel}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#B66F51] transition-transform duration-500 ${
                        active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="relative flex-1 sm:w-56">
                <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#38251E]/70" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search tacos, matcha, truffle…"
                  aria-label="Search menu items"
                  className="w-full border-b border-[#38251E]/25 bg-transparent py-1.5 pl-6 pr-6 text-xs text-[#241914] placeholder:text-[#38251E]/70 focus:border-[#B66F51] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[#38251E]/70 hover:text-[#241914]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSignaturesOnly((prev) => !prev)}
                aria-pressed={signaturesOnly}
                className={`inline-flex shrink-0 items-center gap-1.5 border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  signaturesOnly
                    ? 'border-[#9E5329] bg-[#9E5329] text-[#FFFDF8]'
                    : 'border-[#38251E]/20 text-[#38251E]/75 hover:border-[#9E5329] hover:text-[#9E5329]'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                Signatures
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <section className="bg-[#F7F1E7] pb-24 pt-10">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-3 border-b border-[#38251E]/10 pb-4 text-[10px] uppercase tracking-[0.14em] text-[#38251E]/70">
            <span className="font-mono">
              {selectedCategory === 'all'
                ? 'The full menu'
                : menuCategories.find((cat) => cat.id === selectedCategory)?.label}
              <span className="mx-2 text-[#38251E]/70">/</span>
              {filteredItems.length} of {menuItems.length} items
            </span>
            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[9px] tracking-[0.1em] text-[#38251E]/70 sm:inline">
                In-café prices at counter
              </span>
              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold uppercase tracking-[0.14em] text-[#9E5329] hover:text-[#241914]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeCategoriesToRender.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${signaturesOnly}-${searchQuery}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="space-y-20"
              >
                {activeCategoriesToRender.map((category) => (
                  <MenuCategory key={category.id} category={category} items={category.items} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border border-[#38251E]/14 bg-[#FFFDF8] px-6 py-20 text-center"
              >
                <Coffee className="mx-auto h-8 w-8 text-[#B66F51]" />
                <h2 className="mt-5 font-serif text-3xl text-[#241914]">Nothing on the pass yet</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-[#38251E]/75">
                  No items match that search. Try clearing it, or return to the full menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 bg-[#38251E] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
                >
                  Show the complete menu
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-20 border-t border-[#38251E]/14 pt-5">
            <Marquee
              duration={58}
              items={[
                'Baked this morning',
                'Roasted this week',
                'Breakfast until 11 AM',
                'Ceremonial matcha',
                'Nine-hour Dutch coffee',
                'Verified bean pricing',
              ]}
              textClassName="font-mono text-[9px] uppercase tracking-[0.22em] text-[#38251E]/70"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
