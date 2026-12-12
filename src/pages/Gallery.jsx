import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Instagram, Images } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { GalleryGrid } from '../components/GalleryGrid';
import { ScrollReveal } from '../components/ScrollReveal';
import { BadgeSeal } from '../components/BadgeSeal';
import { Marquee } from '../components/Marquee';
import { imageManifest } from '../data/imageManifest';
import { brandInfo } from '../data/brandData';

const groupAliases = {
  All: 'All',
  Food: 'Food',
  Coffee: 'Coffee',
  Drinks: 'Drinks',
  Interior: 'Interior',
  Ambience: 'Ambience',
  'Café Experience': 'Ambience',
};

const journalFacts = [
  { value: '101', label: 'Archive frames' },
  { value: '04', label: 'Rooms & kitchens' },
  { value: '06', label: 'Origins & estates' },
  { value: '24', label: 'Months of pouring' },
];

export default function Gallery() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get('filter');
  const startGroup = groupAliases[requested] || 'All';

  return (
    <PageTransition
      title="Gallery — Bouée Coffee Roasters & Café, Piplod, Surat"
      description="A visual journal from Bouée Coffee Roasters & Café in Piplod, Surat: slow mornings, Probat roast days, plated food, matcha, courtyards and coffee origin estates."
    >
      {/* Masthead */}
      <section className="relative overflow-hidden paper-grain bg-[#F7F1E7] pb-10 pt-32 lg:pt-36">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-24 select-none font-serif text-[14rem] font-light leading-none text-[#38251E]/[0.035] sm:text-[22rem]"
        >
          04
        </span>

        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal immediate className="lg:col-span-7">
              <p className="editorial-label text-[#9E5329]">
                Visual Journal · {brandInfo.instagramHandle}
              </p>
              <h1 className="type-hero mt-7 font-normal text-[#241914]">
                Life inside
                <span className="block italic text-[#9E5329]">the roastery.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#38251E]/75 sm:text-lg">
                No stock photography, no seasonal clutter. Just the rooms, plates, pours and origin
                journeys that make a morning at Bouée feel like a morning at Bouée.
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.08} className="lg:col-span-5">
              <div className="flex items-start justify-between gap-5 border-t border-[#38251E]/20 pt-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9E5329]">
                    From the archive
                  </p>
                  <p className="mt-3 max-w-sm font-serif text-xl italic leading-snug text-[#241914]">
                    “Shot between service, on the pass, and on the estates we buy from.”
                  </p>
                  <a
                    href={brandInfo.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E5329]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span className="link-line">Follow the feed</span>
                    <ArrowUpRight className="h-3 w-3 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                  </a>
                </div>
                <BadgeSeal size={110} tone="dark" className="hidden shrink-0 sm:block" />
              </div>
            </ScrollReveal>
          </div>

          {/* Journal ledger */}
          <ScrollReveal
            immediate
            delay={0.12}
            className="mt-12 grid grid-cols-2 gap-y-7 border-y border-[#38251E]/14 py-7 sm:grid-cols-4 sm:divide-x sm:divide-[#38251E]/12"
          >
            {journalFacts.map((fact, index) => (
              <div key={fact.label} className={`flex items-start gap-3 sm:px-6 ${index === 0 ? 'sm:pl-0' : ''}`}>
                <Images className="mt-1 hidden h-3.5 w-3.5 shrink-0 text-[#9E5329]/70 sm:block" />
                <div>
                  <p className="font-serif text-3xl font-light leading-none text-[#9E5329]">
                    {fact.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
                    {fact.label}
                  </p>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* The wall */}
      <section className="bg-[#F7F1E7] pb-24 pt-4">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#38251E]/70">
              The contact sheet · Piplod &amp; origin
            </p>
            <Link
              to="/menu"
              className="group hidden items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#38251E]/75 transition-colors hover:text-[#241914] sm:inline-flex"
            >
              <span className="link-line">See it on the menu</span>
              <ArrowUpRight className="h-3 w-3 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </Link>
          </div>

          <GalleryGrid items={imageManifest} initialGroup={startGroup} showFilters />

          <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[#38251E]/14 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-md font-serif text-2xl italic leading-snug text-[#38251E]/80">
              The room changes with the light. Come see it in person.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 bg-[#38251E] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
              >
                Plan your visit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={brandInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#38251E]/25 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:border-[#38251E]"
              >
                <Instagram className="h-3.5 w-3.5" />
                More on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="border-y border-[#38251E]/12 bg-[#FFFDF8] py-4">
        <Marquee
          duration={56}
          items={[
            'Slow mornings',
            'Probat roast days',
            'Space to breathe',
            'Origin journeys',
            'Plated with care',
            'Piplod, Surat',
          ]}
          textClassName="font-serif text-2xl italic text-[#38251E]/70"
        />
      </div>
    </PageTransition>
  );
}
