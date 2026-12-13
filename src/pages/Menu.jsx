import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Coffee } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { MenuBook } from '../components/MenuBook';
import { GuestNotesCarousel } from '../components/GuestNotesCarousel';
import { ScrollReveal } from '../components/ScrollReveal';
import { menuCategories, menuItems } from '../data/menuData';

const bookCategoriesBase = menuCategories.filter((cat) => cat.id !== 'all');

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(
    menuCategories.some((cat) => cat.id === initialCat) ? initialCat : 'all'
  );
  const [bookCategoryId, setBookCategoryId] = useState(
    initialCat !== 'all' && bookCategoriesBase.some((cat) => cat.id === initialCat)
      ? initialCat
      : bookCategoriesBase[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && menuCategories.some((cat) => cat.id === paramCat)) {
      setSelectedCategory(paramCat);
      if (paramCat !== 'all') {
        setBookCategoryId(paramCat);
      }
    }
  }, [searchParams]);

  const handleSelectCategory = (id) => {
    setSelectedCategory(id);
    if (id !== 'all') {
      setBookCategoryId(id);
    }
    if (id === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: id }, { replace: true });
    }
  };

  const handleBookTurn = (catId) => {
    setBookCategoryId(catId);
    setSelectedCategory(catId);
    setSearchParams({ category: catId }, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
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
  }, [searchQuery]);

  const bookCategories = useMemo(
    () =>
      bookCategoriesBase
        .map((cat) => ({
          ...cat,
          items: filteredItems.filter((item) => item.category === cat.id),
        }))
        .filter((cat) => cat.items.length > 0),
    [filteredItems]
  );

  const resetFilters = () => {
    handleSelectCategory('all');
    setSearchQuery('');
  };

  const isFiltering = selectedCategory !== 'all' || Boolean(searchQuery.trim());

  return (
    <PageTransition
      title="Menu — Bouée Coffee Roasters & Café, Surat"
      description="Explore Bouée's complete Piplod café menu with prices: 9-hour Dutch coffee, 20-hour Orange Cold Brew, ceremonial matcha, croissants, smoothie bowls, tacos, pastas, pizzas, and freshly roasted beans."
    >
      {/* Compact Masthead */}
      <section className="relative overflow-hidden paper-grain bg-[#F7F1E7] pb-6 pt-24 lg:pb-8 lg:pt-28">
        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <ScrollReveal immediate>
              <p className="editorial-label text-[#9E5329]">Piplod Kitchen &amp; Roastery</p>
              <h1 className="mt-3 font-serif text-4xl font-normal leading-none text-[#241914] sm:text-5xl lg:text-6xl">
                The <span className="italic text-[#9E5329]">Menu</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.06} className="max-w-lg">
              <p className="text-xs leading-relaxed text-[#38251E]/75 sm:text-sm">
                Take the long way through our handcrafted offerings — brewed and baked fresh in Piplod.
              </p>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9E5329]">
                Breakfast 8–11 AM · All-Day Café 8 AM – 12:30 AM · All prices in INR
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Sticky filter rail (category tabs + search only; no Signatures or Cards/List buttons) */}
      <div className="sticky top-[56px] z-20 border-y border-[#38251E]/12 bg-[#FFFDF8]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-2 py-2.5 xl:flex-row xl:items-center xl:justify-between">
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-4 overflow-x-auto py-1">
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

            <div className="flex shrink-0 items-center gap-3">
              <div className="relative flex-1 sm:w-52">
                <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#38251E]/70" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search menu…"
                  aria-label="Search menu items"
                  className="w-full border-b border-[#38251E]/25 bg-transparent py-1 pl-6 pr-6 text-xs text-[#241914] placeholder:text-[#38251E]/70 focus:border-[#B66F51] focus:outline-none"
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

              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#9E5329] hover:text-[#241914]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Menu Body — Cards only */}
      <section className="overflow-x-clip bg-[#F7F1E7] pb-14 pt-6 lg:pb-16 lg:pt-8">
        {bookCategories.length > 0 ? (
          <MenuBook
            categories={bookCategories}
            activeCategoryId={
              bookCategories.some((c) => c.id === bookCategoryId)
                ? bookCategoryId
                : bookCategories[0].id
            }
            onSelectCategory={handleBookTurn}
          />
        ) : (
          <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
            <div className="border border-[#38251E]/14 bg-[#FFFDF8] px-6 py-20 text-center">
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
            </div>
          </div>
        )}
      </section>

      <GuestNotesCarousel eyebrow="Guest Notes" />
    </PageTransition>
  );
}
