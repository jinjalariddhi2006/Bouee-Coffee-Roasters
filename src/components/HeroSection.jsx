import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';
import { BadgeSeal } from './BadgeSeal';
import { Marquee } from './Marquee';
import { Magnetic } from './Magnetic';

const heroFacts = [
  'In-house Probat roastery',
  'Rise & Tide · 8–11 AM',
  'Rawalvasya Estate, Piplod',
];

const copyParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.14 },
  },
};

const fadeRise = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: EDITORIAL_EASE },
  },
};

const lineRise = {
  hidden: { y: '118%' },
  show: { y: '0%', transition: { duration: 1.05, ease: EDITORIAL_EASE } },
};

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
            initial={prefersReduced ? false : 'hidden'}
            animate="show"
            variants={copyParent}
            className="relative z-10 flex flex-col justify-center pb-12 pt-28 lg:col-span-6 lg:py-32 lg:pr-10 xl:pr-16"
          >
            <motion.p variants={fadeRise} className="editorial-label text-[#9E5329]">
              Experiential Roastery &amp; Café · Piplod, Surat
            </motion.p>

            <h1 className="type-hero mt-7 font-normal text-[#241914]">
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={lineRise} className="block will-change-transform">
                  Good coffee.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={lineRise} className="block italic text-[#9E5329]">
                  Beautiful
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={lineRise} className="block will-change-transform">
                  moments.
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeRise}
              className="mt-7 max-w-md text-base leading-relaxed text-[#38251E]/75 sm:text-lg"
            >
              A little corner of comfort, crafted around beautiful coffee, thoughtful food and
              everyday moments — roasted in small batches, right here in Piplod.
            </motion.p>

            <motion.div
              variants={fadeRise}
              className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <Magnetic strength={0.16}>
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-3 bg-[#38251E] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFFDF8] transition-colors duration-300 hover:bg-[#9E5329] sm:px-7"
                >
                  <span>Explore the Menu</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              <Link
                to="/story"
                className="group inline-flex items-center gap-2 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38251E]"
              >
                <span className="link-line">Discover Our Story</span>
                <ArrowRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            <motion.ul
              variants={fadeRise}
              className="mt-10 flex flex-wrap items-center gap-y-3 text-[10px] uppercase tracking-[0.16em] text-[#38251E]/70 sm:mt-14"
            >
              {heroFacts.map((fact, index) => (
                <li key={fact} className="flex items-center">
                  {index > 0 && <span className="mx-3 h-3 w-px bg-[#38251E]/20" />}
                  <span>{fact}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeRise}
              className="mt-4 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#38251E]/60"
            >
              <MapPin className="h-3 w-3 text-[#B66F51]" />
              <span>21.1538° N · 72.7712° E · Piplod</span>
            </motion.div>
          </motion.div>

          {/* ---- Right: medium editorial photograph composition ----------- */}
          <div className="relative flex items-center justify-center pb-14 pt-4 lg:col-span-6 lg:py-24">
            <div className="relative w-full max-w-[430px] sm:max-w-[460px]">
              <div className="frame-offset relative border border-[#38251E]/12 bg-[#FFFDF8] p-2.5 shadow-[0_26px_65px_-30px_rgba(36,25,20,0.38)]">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.15, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="relative h-[360px] overflow-hidden bg-[#E9DDCC] sm:h-[420px] lg:h-[455px]"
                  data-no-reveal
                >
                  <motion.div
                    style={prefersReduced ? undefined : { y: imageY, scale: imageScale }}
                    className="absolute inset-[-6%]"
                  >
                    <motion.img
                      src="/assets/interior/dining-room-interior.jpg"
                      alt="Warm sunlit dining room with oak tables at Bouée Coffee Roasters in Piplod"
                      loading="eager"
                      fetchpriority="high"
                      decoding="async"
                      initial={
                        prefersReduced
                          ? false
                          : { opacity: 0, scale: 1.12, filter: 'blur(12px)' }
                      }
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      transition={{ duration: 1.4, delay: 0.16, ease: EDITORIAL_EASE }}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>

                  {/* Liquid pour veil — a cream blob opens over the photograph. */}
                  {!prefersReduced && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 1, scale: 1.02, rotate: -3 }}
                        animate={{ opacity: 0, scale: 1.65, rotate: 4 }}
                        transition={{ duration: 1.35, delay: 0.18, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute inset-[-32%] bg-[#F7F1E7]"
                        style={{ borderRadius: '56% 44% 48% 52% / 50% 46% 54% 50%' }}
                      />
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0.5, scale: 0.86 }}
                        animate={{ opacity: 0, scale: 1.26 }}
                        transition={{ duration: 1.05, delay: 0.32, ease: EDITORIAL_EASE }}
                        className="pointer-events-none absolute inset-[-16%] bg-[#E9DDCC]"
                        style={{ borderRadius: '44% 56% 62% 38% / 46% 60% 40% 54%' }}
                      />
                    </>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241914]/65 via-transparent to-[#241914]/10" />

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.95, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-6 sm:bottom-5"
                  >
                    <div className="pl-28 sm:pl-32">
                      <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#E9DDCC]/80">
                        The dining room
                      </p>
                      <p className="mt-1 font-serif text-xl italic leading-tight text-[#FFFDF8] sm:text-2xl">
                        Made for unhurried hours.
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Overlapping cold brew frame (compact) */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 26, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: -1.5 }}
                transition={{ duration: 0.95, delay: 0.65, ease: EDITORIAL_EASE }}
                className="absolute -bottom-5 -left-2 z-10 w-28 border border-[#38251E]/12 bg-[#FFFDF8] p-1.5 shadow-[0_20px_44px_-20px_rgba(36,25,20,0.55)] sm:-left-6 sm:w-32"
                data-no-reveal
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#E9DDCC]">
                  <img
                    src="/assets/coffee/orange-cold-brew.jpg"
                    alt="Orange Cold Brew at Bouée, served over ice"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-1 px-0.5 pb-0.5 pt-1.5">
                  <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#38251E]/75">
                    Cold Brew
                  </span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-[#9E5329]">
                    ₹290
                  </span>
                </div>
              </motion.div>

              {/* Rotating seal */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, rotate: -32, scale: 0.92 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.75, ease: EDITORIAL_EASE }}
                className="absolute -right-3 -top-6 z-10 text-[#38251E] sm:-right-8 sm:-top-8"
              >
                <BadgeSeal size={98} tone="dark" className="sm:hidden" />
                <BadgeSeal size={120} tone="dark" className="hidden sm:block" />
              </motion.div>

              <span className="vertical-text absolute -right-7 top-1/2 hidden -translate-y-1/2 font-mono text-[8px] uppercase tracking-[0.28em] text-[#38251E]/55 xl:block">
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
              animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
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
    </section>
  );
}
