import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';
import { BadgeSeal } from './BadgeSeal';
import { Marquee } from './Marquee';

const heroFacts = [
  'In-house Probat roastery',
  'Rise & Tide · 8–11 AM',
  'Rawalvasya Estate, Piplod',
];

export function HeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-[#F7F1E7]">
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <div className="grid min-h-[100svh] lg:grid-cols-12 lg:items-stretch">
          {/* ---- Left: editorial statement -------------------------------- */}
          <motion.div
            style={prefersReduced ? undefined : { y: copyY }}
            className="relative z-10 flex flex-col justify-center pb-12 pt-28 lg:col-span-6 lg:py-32 lg:pr-10 xl:pr-16"
          >
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="editorial-label text-[#9E5329]"
            >
              Experiential Roastery &amp; Café · Piplod, Surat
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.08, ease: EDITORIAL_EASE }}
              className="type-hero mt-7 font-normal text-[#241914]"
            >
              Good coffee.
              <span className="block italic text-[#9E5329]">Beautiful</span>
              <span className="block">moments.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-md text-base leading-relaxed text-[#38251E]/75 sm:text-lg"
            >
              A little corner of comfort, crafted around beautiful coffee, thoughtful food and
              everyday moments — roasted in small batches, right here in Piplod.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-3 bg-[#38251E] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] transition-colors duration-300 hover:bg-[#9E5329] sm:px-7"
              >
                <span>Explore the Menu</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/story"
                className="group inline-flex items-center gap-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38251E]"
              >
                <span className="link-line">Discover Our Story</span>
                <ArrowRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <motion.ul
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mt-12 flex flex-wrap items-center gap-y-3 text-[10px] uppercase tracking-[0.16em] text-[#38251E]/70 sm:mt-16"
            >
              {heroFacts.map((fact, index) => (
                <li key={fact} className="flex items-center">
                  {index > 0 && <span className="mx-3 h-3 w-px bg-[#38251E]/20" />}
                  <span>{fact}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ---- Right: photographic composition -------------------------- */}
          <div className="relative lg:col-span-6 lg:py-6">
            <div className="relative h-[68vh] min-h-[460px] sm:h-[72vh] lg:h-full lg:min-h-[780px]">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.12, ease: EDITORIAL_EASE }}
                className="absolute inset-0 overflow-hidden"
              >
                <motion.img
                  src="/assets/interior/dining-room-interior.jpg"
                  alt="Warm sunlit dining room with oak tables at Bouée Coffee Roasters in Piplod"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241914]/55 via-transparent to-[#241914]/10" />

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#E9DDCC]/80">
                      The dining room
                    </p>
                    <p className="mt-1 font-serif text-2xl italic leading-tight text-[#FFFDF8] sm:text-3xl">
                      Made for unhurried hours.
                    </p>
                  </div>
                  <span className="hidden h-10 w-px bg-[#FFFDF8]/35 sm:block" />
                  <p className="hidden max-w-[9rem] text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[#E9DDCC]/65 sm:block">
                    Oak tables, warm light, and the smell of fresh roast.
                  </p>
                </div>
              </motion.div>

              {/* Overlapping cold brew frame */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: EDITORIAL_EASE }}
                className="absolute -left-2 bottom-24 w-[8.5rem] border border-[#38251E]/10 bg-[#FFFDF8] p-1.5 shadow-[0_22px_50px_-24px_rgba(36,25,20,0.55)] sm:w-40 lg:-left-10 lg:bottom-28 lg:w-44"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#E9DDCC]">
                  <img
                    src="/assets/coffee/orange-cold-brew.jpg"
                    alt="Orange Cold Brew at Bouée, served over ice"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
                    Orange Cold Brew
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#9E5329]">
                    20h
                  </span>
                </div>
              </motion.div>

              {/* Rotating seal with supplied logo */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, rotate: -18 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.55, ease: EDITORIAL_EASE }}
                className="absolute right-4 top-5 text-[#FFFDF8] sm:right-6 sm:top-7 lg:right-8 lg:top-9"
              >
                <BadgeSeal size={112} className="sm:hidden" />
                <BadgeSeal size={148} className="hidden sm:block" />
              </motion.div>

              <span className="vertical-text absolute -right-1 top-1/2 hidden -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.3em] text-[#FFFDF8]/75 xl:block">
                Rawalvasya Estate · Since 2025
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue + ticker */}
      <div className="relative border-y border-[#38251E]/10 bg-[#38251E]">
        <div className="mx-auto flex max-w-[1480px] items-center gap-6 px-5 py-3.5 sm:px-8 lg:px-10">
          <a
            href="#brand-intro"
            aria-label="Scroll to the Bouée introduction"
            className="group inline-flex shrink-0 items-center gap-2.5 border-r border-[#E9DDCC]/20 pr-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#E9DDCC]/70 transition-colors hover:text-[#FFFDF8]"
          >
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#B66F51]" />
            </motion.span>
            <span className="hidden sm:inline">Scroll</span>
          </a>

          <Marquee
            className="flex-1"
            duration={52}
            tone="light"
            items={[
              'Small-batch Probat roasting',
              'Nine-hour Dutch coffee',
              'Twenty-hour cold brew',
              'Ceremonial matcha',
              'Breakfast 8–11 AM',
              'Roasted in Piplod, Surat',
            ]}
            textClassName="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E9DDCC]/80"
          />
        </div>
      </div>

      <div className="absolute right-6 top-24 hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#38251E]/70 xl:flex">
        <MapPin className="h-3.5 w-3.5 text-[#B66F51]" />
        <span>21.1538° N · 72.7712° E</span>
      </div>
    </section>
  );
}
