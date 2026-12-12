import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Coffee,
  Instagram,
  MapPin,
  Navigation,
  Sparkles,
} from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { VisitSection } from '../components/VisitSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { ParallaxImage } from '../components/ParallaxImage';
import { BadgeSeal } from '../components/BadgeSeal';
import { Marquee } from '../components/Marquee';
import { Magnetic } from '../components/Magnetic';
import { brandInfo } from '../data/brandData';

const beforeYouArrive = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Rise & Tide, 8 to 11',
    copy: 'Mornings are for flaky croissants, smoothie bowls, mango and burrata sourdough, and a slow first pour. Breakfast finishes at 11 AM sharp.',
    note: 'Breakfast · Daily 8–11 AM',
  },
  {
    number: '02',
    icon: Coffee,
    title: 'The Probat & the bar',
    copy: 'Watch small-batch roasting through the week, taste the current single origin at the bar, or take a 220g bag home from the retail shelf.',
    note: 'Roastery · Small batch, in-house',
  },
  {
    number: '03',
    icon: Instagram,
    title: 'Community mornings',
    copy: 'Cuppings, matcha workshops and Sunday table conversations are announced on Instagram first — the best way to catch a quieter, closer look at the craft.',
    note: `Updates · ${brandInfo.instagramHandle}`,
  },
];

const atmosphereFrames = [
  {
    src: '/assets/interior/outdoor-patio-seating.jpg',
    alt: 'Shaded courtyard seating at Bouée Coffee Roasters, Piplod',
    caption: 'The courtyard · shade and slow hours',
    className: 'aspect-[4/5]',
  },
  {
    src: '/assets/interior/cafe-counter-bakery.jpg',
    alt: 'Bouée espresso bar and bakery display counter',
    caption: 'The counter · pastries and espresso',
    className: 'aspect-square',
  },
  {
    src: '/assets/ambience/table-service-sunlight.jpg',
    alt: 'Table service in the sunlit dining room at Bouée',
    caption: 'The dining room · all-day service',
    className: 'aspect-[4/5]',
  },
];

export default function Visit() {
  return (
    <PageTransition
      title="Visit Us — Bouée Coffee Roasters & Café, Piplod, Surat"
      description="Find Bouée Coffee Roasters & Café at Rawalvasya Estate, Maharana Pratap Road, near Lalbhai Contractor Stadium, Piplod, Surat 395007. Verified hours, directions and what to expect."
    >
      {/* Masthead */}
      <section className="relative overflow-hidden paper-grain bg-[#F7F1E7] pb-16 pt-32 lg:pb-20 lg:pt-36">
        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal immediate className="lg:col-span-6">
              <p className="editorial-label text-[#9E5329]">Visit Us · Piplod, Surat</p>
              <h1 className="type-hero mt-7 font-normal text-[#241914]">
                Come sit
                <span className="block italic text-[#9E5329]">with us.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#38251E]/78 sm:text-lg">
                Ground floor of Rawalvasya Estate, along Maharana Pratap Road — a short turn from
                Lalbhai Contractor Stadium. Come for the roast, stay for the room.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Magnetic strength={0.16}>
                  <a
                    href={brandInfo.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#38251E] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Get directions
                  </a>
                </Magnetic>
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E]"
                >
                  <span className="link-line">Browse the menu</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-2 gap-y-6 border-t border-[#38251E]/14 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#38251E]/70">
                    Doors open
                  </p>
                  <p className="mt-1.5 font-serif text-2xl leading-none text-[#241914]">
                    8 AM<span className="ml-1 font-sans text-xs font-medium text-[#38251E]/70">daily</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#38251E]/70">
                    Breakfast until
                  </p>
                  <p className="mt-1.5 font-serif text-2xl leading-none text-[#241914]">
                    11 AM
                  </p>
                </div>
                <div className="mt-1 sm:mt-0">
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#38251E]/70">
                    Café closes
                  </p>
                  <p className="mt-1.5 font-serif text-2xl leading-none text-[#241914]">
                    12:30 AM
                  </p>
                </div>
                <div className="mt-1 sm:mt-0">
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#38251E]/70">
                    Neighbourhood
                  </p>
                  <p className="mt-1.5 font-serif text-2xl leading-none text-[#241914]">
                    Piplod
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-6">
              <div className="relative">
                <div className="frame-offset frame-offset--left border border-[#38251E]/12 bg-[#FFFDF8] p-2">
                  <ParallaxImage
                    src="/assets/interior/dining-room-interior.jpg"
                    alt="Warm interior of Bouée Coffee Roasters in Piplod, Surat"
                    className="aspect-[4/5] sm:aspect-[5/5.4]"
                    range={24}
                    priority
                  />
                </div>
                <div className="absolute -bottom-5 left-5 flex items-center gap-3 border border-[#38251E]/12 bg-[#FFFDF8] px-3.5 py-2.5 shadow-[0_20px_40px_-28px_rgba(36,25,20,0.5)]">
                  <MapPin className="h-4 w-4 text-[#9E5329]" />
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
                      Find us at
                    </p>
                    <p className="text-[11px] font-semibold text-[#241914]">Rawalvasya Estate</p>
                  </div>
                </div>
                <BadgeSeal
                  size={116}
                  tone="dark"
                  className="absolute -right-2 -top-8 hidden text-[#38251E] sm:block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified address, hours and map */}
      <VisitSection eyebrow="The Practicalities · Address & Hours" />

      {/* Before you arrive */}
      <section className="bg-[#FFFDF8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="Good to know"
            title="Before you"
            accent="take a seat"
            description="Three small things that make a first visit feel like a return visit."
            index="02"
          />

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {beforeYouArrive.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.number} delay={index * 0.07} className="group relative">
                  <div className="h-px w-full bg-[#38251E]/14" />
                  <div className="flex items-center justify-between pt-4">
                    <span className="font-serif text-[3rem] font-light leading-none text-[#38251E]/15">
                      {item.number}
                    </span>
                    <Icon className="h-4 w-4 text-[#9E5329]" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight text-[#241914]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#38251E]/70">{item.copy}</p>
                  <p className="mt-4 border-t border-[#38251E]/12 pt-3 font-mono text-[8px] uppercase tracking-[0.15em] text-[#9E5329]">
                    {item.note}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#38251E]/14 pt-6">
            <p className="max-w-lg font-serif text-2xl italic leading-snug text-[#38251E]/80">
              Bring a book, bring a friend, or bring neither. The table waits.
            </p>
            <a
              href={brandInfo.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#38251E]/70 transition-colors hover:text-[#241914]"
            >
              <span className="link-line">B2B &amp; bean store</span>
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Atmosphere */}
      <section className="border-y border-[#38251E]/12 bg-[#E9DDCC]/55 py-20 lg:py-24">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-[#9E5329]">The Rooms</p>
              <h2 className="type-section mt-5 font-normal text-[#241914]">
                Oak, light and
                <span className="italic text-[#9E5329]"> the smell of fresh roast.</span>
              </h2>
            </div>
            <div className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
              <Clock className="h-3.5 w-3.5 text-[#9E5329]" />
              All-day seating · No reservation needed
            </div>
          </div>

          <div className="mt-11 grid gap-6 sm:grid-cols-3 sm:gap-5">
            {atmosphereFrames.map((frame, index) => (
              <ScrollReveal key={frame.src} delay={index * 0.07} className={index === 1 ? 'sm:mt-9' : ''}>
                <div className="group border border-[#38251E]/12 bg-[#FFFDF8] p-2">
                  <ParallaxImage
                    src={frame.src}
                    alt={frame.alt}
                    className={frame.className}
                    range={18}
                  />
                </div>
                <p className="mt-2.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
                  {frame.caption}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#F7F1E7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <ScrollReveal className="lg:col-span-8">
              <p className="editorial-label text-[#9E5329]">One last thing</p>
              <h2 className="mt-5 font-serif text-3xl font-normal leading-tight text-[#241914] sm:text-4xl">
                The best way to understand Bouée is to
                <span className="italic text-[#9E5329]"> sit at one of our tables.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={brandInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#38251E] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
              >
                <Navigation className="h-3.5 w-3.5" />
                Directions
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 border border-[#38251E]/30 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:border-[#38251E]"
              >
                See the menu
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="border-y border-[#38251E]/12 bg-[#FFFDF8] py-4">
        <Marquee
          duration={54}
          items={[
            'Breakfast 8–11 AM',
            'Café until 12:30 AM',
            'Rawalvasya Estate',
            'Piplod, Surat',
            'No reservation needed',
            'See you soon',
          ]}
          textClassName="font-serif text-2xl italic text-[#38251E]/70"
        />
      </div>
    </PageTransition>
  );
}
