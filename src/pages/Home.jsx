import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Instagram, Flame, Quote } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { HeroSection } from '../components/HeroSection';
import { CoffeeShowcase } from '../components/CoffeeShowcase';
import { VisitSection } from '../components/VisitSection';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal, EDITORIAL_EASE } from '../components/ScrollReveal';
import { ParallaxImage } from '../components/ParallaxImage';
import { LineSpiral } from '../components/LineSpiral';
import { Marquee } from '../components/Marquee';
import { BadgeSeal } from '../components/BadgeSeal';
import { Magnetic } from '../components/Magnetic';
import { brandInfo, communityMoments } from '../data/brandData';
import { menuItems } from '../data/menuData';

const foodEdit = [
  {
    id: 'avocado-burrata-croissant',
    eyebrow: 'Viennoiserie · Morning',
    title: 'Avocado Burrata Croissant',
    priceINR: 390,
    note: 'Flaky butter croissant, smashed avocado, soft burrata.',
    description:
      'Hand-laminated butter croissant layered with ripe avocado and creamy burrata — rich without feeling heavy, and an instant Piplod breakfast ritual.',
    notes: ['Flaky Butter Croissant', 'Ripe Avocado', 'Fresh Burrata'],
    image: '/assets/food/avocado-burrata-croissant.jpg',
    to: '/menu?category=croissants',
  },
  {
    id: 'pillow-taco',
    eyebrow: 'Small Plates · All Day',
    title: 'Pillow Taco',
    priceINR: 340,
    note: 'Soft shell, crunchy avocado, house hot sauce.',
    description:
      'Soft pillow tacos filled with crunchy avocado, house hot sauce, cool sour cream and crisp lettuce, served alongside tangy salsa.',
    notes: ['Crunchy Avocado', 'House Hot Sauce', 'Tangy Salsa'],
    image: '/assets/food/pillow-taco-overhead.jpg',
    to: '/menu?category=small-plates',
  },
  {
    id: 'caramelised-onion-pasta',
    eyebrow: 'Pasta · Kitchen Signature',
    title: 'Caramelised Onion Pasta',
    priceINR: 460,
    note: 'Slow-cooked onion cream, silky spaghetti, parmesan.',
    description:
      'Silky spaghetti folded into patiently slow-cooked caramelised onion cream sauce and plated fresh from the kitchen pass.',
    notes: ['Slow-Cooked Onion', 'Silky Spaghetti', 'Parmesan'],
    image: '/assets/food/caramelised-onion-pasta.jpg',
    to: '/menu?category=pasta',
  },
  {
    id: 'truffle-pizza',
    eyebrow: 'Pizza · From the Oven',
    title: 'Truffle Pizza',
    priceINR: 560,
    note: 'Airy fermented crust, mozzarella, aromatic truffle.',
    description:
      'Built on a New York–style base with a light, airy Neapolitan-style crust and finished with a rich aromatic truffle glaze.',
    notes: ['Airy Fermented Crust', 'Aromatic Truffle', 'Mozzarella'],
    image: '/assets/food/truffle-pizza.jpg',
    to: '/menu?category=pizza',
  },
  {
    id: 'soya-kheema-pav',
    eyebrow: 'Comfort · Founder’s Favourite',
    title: 'Soya Kheema Pav',
    priceINR: 340,
    note: 'Slow-cooked Bombay spices, warm buttered pav.',
    description:
      'Slow-cooked spiced plant-based soy kheema paired with warm buttered pav — simple, soulful, and a beloved all-day comfort at Bouée.',
    notes: ['Slow-Cooked Kheema', 'Buttered Pav', 'Bombay Spices'],
    image: '/assets/food/soya-kheema-pav.jpg',
    to: '/menu?category=breakfast',
  },
];

const seasonalTable = [
  {
    label: 'Mango Season',
    title: 'Mango & Burrata Sourdough',
    priceINR: 410,
    copy: 'Toasted sourdough, creamy burrata, ripe mango and micro-greens.',
    image: '/assets/food/mango-burrata-sourdough.jpg',
    to: '/menu?category=breakfast',
  },
  {
    label: 'The Matcha Bar',
    title: 'Mango Matcha',
    priceINR: 340,
    copy: 'Golden mango over earthy ceremonial matcha and cold milk.',
    image: '/assets/beverages/mango-matcha.jpg',
    to: '/menu?category=matcha',
  },
  {
    label: 'Limited Reserve',
    title: 'Gold Barrel Aged',
    priceINR: 1620,
    copy: 'Whiskey-barrel aged Gold Label Reserve, poured as V60 or cold brew.',
    image: '/assets/coffee/gold-barrel-aged.jpg',
    to: '/menu?category=roastery-beans',
  },
  {
    label: 'Morning Pairing',
    title: 'Mustard Croissant & Orange Mocha',
    priceINR: 260,
    copy: 'Warm savoury pastry beside our bright orange-zest espresso.',
    image: '/assets/food/mustard-croissant-pairing.jpg',
    to: '/menu?category=croissants',
  },
];

const instagramJournalFrames = [
  { src: '/assets/food/mix-berry-smoothie-bowl.jpg', title: 'Mix Berry Smoothie Bowl', url: 'https://www.instagram.com/p/DgCgkr_AKC3/' },
  { src: '/assets/coffee/cold-brew-table.jpg', title: 'Orange Cold Brew', url: 'https://www.instagram.com/p/Df65OM-AIdg/' },
  { src: '/assets/food/truffle-pizza.jpg', title: 'Truffle Pizza', url: 'https://www.instagram.com/p/DR41MD2jFzF/' },
  { src: '/assets/beverages/mango-matcha.jpg', title: 'Mango Matcha', url: 'https://www.instagram.com/p/DYjxV2fjPLS/' },
  { src: '/assets/ambience/table-service-sunlight.jpg', title: 'Table Service', url: 'https://www.instagram.com/p/Df_mPNED8Me/' },
  { src: '/assets/food/soya-kheema-pav.jpg', title: 'Bombay-Style Soya Kheema Pav', url: 'https://www.instagram.com/p/De1IMTWgwe8/' },
];

function FoodEdit() {
  const [activeId, setActiveId] = useState(foodEdit[0].id);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const activeIndex = Math.max(
    0,
    foodEdit.findIndex((dish) => dish.id === activeId)
  );
  const active = foodEdit[activeIndex] || foodEdit[0];
  const nextDish = foodEdit[(activeIndex + 1) % foodEdit.length];

  useEffect(() => {
    if (paused || prefersReduced) return undefined;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = foodEdit.findIndex((d) => d.id === prev);
        return foodEdit[(idx + 1) % foodEdit.length].id;
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced]);

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Interactive index */}
      <div className="order-2 lg:order-1 lg:col-span-6">
        <div className="border-t border-[#38251E]/14">
          {foodEdit.map((dish, index) => {
            const isActive = dish.id === activeId;
            return (
              <button
                key={dish.id}
                type="button"
                onMouseEnter={() => setActiveId(dish.id)}
                onFocus={() => setActiveId(dish.id)}
                onClick={() => setActiveId(dish.id)}
                aria-pressed={isActive}
                className="group block w-full border-b border-[#38251E]/14 py-4 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] transition-colors ${
                      isActive ? 'text-[#9E5329]' : 'text-[#38251E]/70'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`font-serif text-2xl leading-tight transition-colors sm:text-[1.7rem] ${
                          isActive ? 'text-[#9E5329]' : 'text-[#241914] group-hover:text-[#38251E]'
                        }`}
                      >
                        {dish.title}
                      </h3>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-serif text-lg font-medium text-[#241914]">
                          ₹{dish.priceINR}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                            isActive
                              ? 'rotate-0 text-[#B66F51] opacity-100'
                              : '-rotate-45 text-[#38251E]/30 opacity-0 group-hover:opacity-60'
                          }`}
                        />
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-[#38251E]/70">{dish.note}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-7 min-h-[7rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            >
              <p className="editorial-label text-[#9E5329]">
                {active.eyebrow} · ₹{active.priceINR}
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#38251E]/75">
                {active.description}
              </p>
              <Link
                to={active.to}
                className="group mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E]"
              >
                <span className="link-line">See it on the menu</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Screen-proportioned stacked interactive tasting deck */}
      <div className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6">
        <div className="relative mx-auto w-full max-w-[clamp(285px,36vw,470px)] px-2 pt-3">
          {/* Peeking next plate card behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 -top-1 bottom-8 rotate-[2.6deg] border border-[#38251E]/10 bg-[#F7F1E7] p-2.5 opacity-80 shadow-sm transition-transform duration-700"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#E9DDCC] opacity-45">
              <img src={nextDish.image} alt="" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* Active framed plate */}
          <motion.div
            whileHover={prefersReduced ? undefined : { y: -4 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative z-10 border border-[#38251E]/14 bg-[#FFFDF8] p-2.5 shadow-[0_24px_56px_-26px_rgba(36,25,20,0.4)] sm:p-3"
            data-no-reveal
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DDCC]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.title}
                  loading="lazy"
                  decoding="async"
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 px-1 pb-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/80">
              <span className="truncate">{active.title}</span>
              <span className="shrink-0 font-semibold text-[#9E5329]">₹{active.priceINR}</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-5 flex max-w-[460px] flex-wrap justify-center gap-1.5">
          {active.notes.map((note) => (
            <span
              key={note}
              className="border border-[#38251E]/14 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#38251E]/75"
            >
              {note}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const verifiedBeans = menuItems
    .filter((item) => item.category === 'roastery-beans' && item.priceStatus === 'verified')
    .slice(0, 4);

  return (
    <PageTransition
      title="Bouée Coffee Roasters & Café — Piplod, Surat"
      description="Surat's experiential specialty coffee roastery & all-day café in Piplod. Small-batch roasted single-origin Arabica, Dutch coffee, matcha, croissants & kitchen plates."
    >
      {/* 00 · Hero */}
      <HeroSection />

      {/* 01 · Brand introduction */}
      <section id="brand-intro" className="relative overflow-hidden paper-grain bg-[#F7F1E7] py-20 lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-24 hidden h-[420px] w-[420px] opacity-[0.14] lg:block">
          <LineSpiral lines={4} />
        </div>

        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <p className="editorial-label text-[#9E5329]">01 · The House of Bouée</p>
              <h2 className="type-section mt-6 font-normal text-balance text-[#241914]">
                A café is just four walls.
                <span className="block italic text-[#9E5329]">Until you walk in.</span>
              </h2>
              <p className="mt-7 text-base leading-relaxed text-[#38251E]/80 sm:text-[1.05rem]">
                Founded by four families and named after the French word for buoy
                (<span className="italic">Boh-AY</span>), Bouée exists to take the guesswork out of
                specialty coffee. Here in Piplod, green cherries from Chikmagalur, Tamil Nadu,
                Ethiopia and Uganda are roasted in-house on our Probat drum roaster — then poured
                beside an unhurried all-day kitchen.
              </p>

              <div className="mt-8 border-l-2 border-[#B66F51] pl-5">
                <p className="font-serif text-2xl italic leading-snug text-[#241914]">
                  “Coffee isn’t just a drink. It’s the lifeline you reach for when the day
                  overwhelms you.”
                </p>
                <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#38251E]/70">
                  From the founders’ notes · Opened {brandInfo.openingDate}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link
                  to="/story"
                  className="group inline-flex items-center gap-2 border-b border-[#38251E] pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:border-[#B66F51] hover:text-[#9E5329]"
                >
                  <span>Read our complete story</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#38251E]/70">
                  <Flame className="h-3.5 w-3.5 text-[#B66F51]" />
                  {brandInfo.roaster}
                </span>
              </div>
            </ScrollReveal>

            {/* Photographic collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8">
                  <div className="group frame-offset border border-[#38251E]/12 bg-[#FFFDF8] p-2">
                    <ParallaxImage
                      src="/assets/interior/dining-room-interior.jpg"
                      alt="Sunlight across oak dining tables inside Bouée Coffee Roasters"
                      className="aspect-[4/5]"
                      range={28}
                    />
                  </div>
                  <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
                    The dining room · Rawalvasya Estate
                  </p>
                </div>
                <div className="col-span-4 flex flex-col gap-4 pt-10">
                  <div className="border border-[#38251E]/12 bg-[#FFFDF8] p-1.5">
                    <ParallaxImage
                      src="/assets/interior/oak-table-floral.jpg"
                      alt="Minimalist oak table with a bud vase at Bouée"
                      className="aspect-square"
                      range={18}
                    />
                  </div>
                  <div className="border border-[#38251E]/12 bg-[#FFFDF8] p-1.5">
                    <ParallaxImage
                      src="/assets/ambience/booth-conversations.jpg"
                      alt="Guests in conversation over coffee in a Bouée booth"
                      className="aspect-[3/4]"
                      range={18}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Signature coffee */}
      <CoffeeShowcase />

      {/* 03 · The Food Edit */}
      <section className="bg-[#FFFDF8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <SectionHeading
            eyebrow="03 · The Food Edit"
            title="Crafted plates,"
            accent="morning to midnight"
            description="A kitchen that follows the coffee. Hover through the edit to see what is leaving the pass today."
            index="03"
            action={
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 border border-[#38251E] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:bg-[#38251E] hover:text-[#FFFDF8]"
              >
                <span>Explore the full menu</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />

          <div className="mt-12 lg:mt-16">
            <FoodEdit />
          </div>
        </div>
      </section>

      {/* 04 · Roastery experience */}
      <section className="relative overflow-hidden bg-[#38251E] py-20 text-[#F7F1E7] lg:py-28">
        <div className="pointer-events-none absolute inset-0 paper-grain-dark opacity-60" />
        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <p className="editorial-label text-[#C98A6B]">04 · The Experiential Roastery</p>
              <h2 className="type-section mt-6 font-normal text-balance text-[#FFFDF8]">
                See it roasted.
                <span className="block italic text-[#E9DDCC]">Smell it fresh.</span>
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-[#E9DDCC]/80 sm:text-base">
                <span className="font-mono text-[11px] text-[#C98A6B]">/noun/</span> — a place where
                coffee is not merely poured, but witnessed. Every green lot is profiled and roasted
                in small batches on our Probat drum roaster, right here in Piplod.
              </p>

              <div className="mt-8 border-t border-[#E9DDCC]/15 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C98A6B]">
                    Verified releases · 220g
                  </p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#E9DDCC]/60">
                    All prices in INR
                  </span>
                </div>
                <div className="mt-3 divide-y divide-[#E9DDCC]/12">
                  {verifiedBeans.map((bean) => (
                    <div key={bean.id} className="flex items-baseline justify-between gap-4 py-3">
                      <div>
                        <p className="font-serif text-lg leading-tight text-[#FFFDF8]">{bean.name}</p>
                        <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#E9DDCC]/55">
                          {bean.tastingNotes.join(' · ')}
                        </p>
                      </div>
                      <span className="shrink-0 font-serif text-lg text-[#E9DDCC]">
                        ₹{bean.priceINR.toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Magnetic strength={0.16}>
                  <Link
                    to="/menu?category=roastery-beans"
                    className="inline-flex items-center gap-2 bg-[#F7F1E7] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#241914] transition-colors hover:bg-[#B66F51] hover:text-[#FFFDF8]"
                  >
                    Browse roastery lots
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Magnetic>
                <a
                  href={brandInfo.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#E9DDCC]/35 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:border-[#FFFDF8]"
                >
                  Shop online
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7">
                  <div className="group border border-[#E9DDCC]/15 bg-[#241914] p-2">
                    <ParallaxImage
                      src="/assets/coffee/probat-roaster-moody.jpg"
                      alt="The Probat drum roaster inside Bouée, Piplod"
                      className="aspect-[4/5]"
                      range={32}
                    />
                  </div>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.18em] text-[#E9DDCC]/60">
                    Probat · Small-batch, in-house
                  </p>
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-4 pt-12">
                  <div className="border border-[#E9DDCC]/15 bg-[#241914] p-2">
                    <ParallaxImage
                      src="/assets/coffee/fresh-roasted-beans-drop.jpg"
                      alt="Freshly roasted coffee beans falling into the cooling tray"
                      className="aspect-[4/5]"
                      range={20}
                    />
                  </div>
                  <div className="border border-[#E9DDCC]/15 bg-[#241914] p-2">
                    <ParallaxImage
                      src="/assets/coffee/probat-brass-detail.jpg"
                      alt="Brass sampler and drum detail on the Probat roaster"
                      className="aspect-square"
                      range={16}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-5 border-t border-[#E9DDCC]/15 pt-5">
                <p className="max-w-sm font-serif text-xl italic leading-snug text-[#E9DDCC]/85">
                  “Roasted this week, poured this morning.”
                </p>
                <BadgeSeal size={104} tone="light" className="hidden text-[#F7F1E7] sm:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Seasonal table (animated float & interactive hover) */}
      <section className="overflow-hidden bg-[#E9DDCC]/55 py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="05 · Seasonal Table"
              title="What is pouring"
              accent="right now"
              description="A rotating edit of fruit-led plates, matcha and small-batch reserves. When it is gone, it is gone."
              index="05"
            />
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#38251E]/15 bg-[#FFFDF8]/80 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#9E5329] sm:self-auto">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#9E5329]" />
              Fresh at the bar
            </span>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {seasonalTable.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.09,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -10 }}
                className={index % 2 === 1 ? 'lg:mt-8' : ''}
              >
                <Link
                  to={item.to}
                  className="group block h-full border border-transparent p-2 transition-colors duration-500 hover:border-[#38251E]/12 hover:bg-[#FFFDF8]/75 hover:shadow-[0_24px_48px_-28px_rgba(36,25,20,0.35)]"
                >
                  <div className="relative overflow-hidden bg-[#FFFDF8] p-2">
                    <div className={`overflow-hidden ${index % 3 === 0 ? 'aspect-[4/4.6]' : 'aspect-square'}`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                      />
                    </div>
                    <span className="pointer-events-none absolute right-4 top-4 translate-y-1 rounded-full bg-[#241914]/90 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-[#FFFDF8] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      ₹{item.priceINR.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#38251E]/20 pt-3 transition-colors duration-300 group-hover:border-[#9E5329]">
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#9E5329]">
                      {item.label}
                    </span>
                    <span className="font-serif text-base font-medium text-[#241914]">
                      ₹{item.priceINR.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl leading-tight text-[#241914] transition-colors group-hover:text-[#9E5329]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#38251E]/75">{item.copy}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · Instagram & community */}
      <section className="border-y border-[#38251E]/12 bg-[#FFFDF8] py-20 lg:py-24">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="06 · Community Voices"
              title="Heard around"
              accent="the tables"
              description={`Real comments from ${brandInfo.instagramHandle} — unedited, and kept exactly as they were written.`}
            />
            <a
              href={brandInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start bg-[#38251E] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329] sm:self-auto"
            >
              <Instagram className="h-4 w-4" />
              Follow the café
            </a>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Lead quote */}
            <ScrollReveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border-t-2 border-[#38251E] pt-6">
                <div>
                  <Quote className="h-6 w-6 text-[#B66F51]" />
                  <p className="mt-5 font-serif text-3xl italic leading-snug text-[#241914] sm:text-[2.4rem]">
                    {communityMoments[0].quote}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-[#38251E]/12 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-[#9E5329]">{communityMoments[0].author}</p>
                    <p className="text-xs text-[#38251E]/70">{communityMoments[0].context}</p>
                  </div>
                  <a
                    href={communityMoments[0].sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View the original Instagram post"
                    className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#38251E]/70 hover:text-[#9E5329]"
                  >
                    Original
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Remaining quotes */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#38251E]/12 border-y border-[#38251E]/12">
                {communityMoments.slice(1).map((moment, index) => (
                  <ScrollReveal key={moment.id} delay={index * 0.05}>
                    <div className="grid gap-4 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                      <div>
                        <p className="font-serif text-xl italic leading-snug text-[#241914]">
                          {moment.quote}
                        </p>
                        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
                          {moment.author} · {moment.context}
                        </p>
                      </div>
                      <a
                        href={moment.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${moment.author}'s Instagram post`}
                        className="inline-flex h-9 w-9 items-center justify-center border border-[#38251E]/15 text-[#38251E]/70 transition-colors hover:border-[#9E5329] hover:text-[#9E5329]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>

          {/* Instagram strip */}
          <div className="mt-12">
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#38251E]/70">
                From the feed · {brandInfo.instagramHandle}
              </p>
              <span className="h-px flex-1 bg-[#38251E]/12" />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-6">
              {instagramJournalFrames.map((frame) => (
                <a
                  key={frame.src}
                  href={frame.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-square overflow-hidden bg-[#E9DDCC]"
                >
                  <img
                    src={frame.src}
                    alt={frame.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-[#241914]/80 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-[10px] font-medium leading-tight text-[#FFFDF8]">
                      {frame.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09 · Visit */}
      <VisitSection compact />

      {/* Closing ticker */}
      <div className="border-y border-[#38251E]/12 bg-[#F7F1E7] py-4">
        <Marquee
          duration={56}
          items={[
            'Orange Cold Brew',
            'Nine-Hour Dutch Coffee',
            'Ceremonial Matcha',
            'Avocado Burrata Croissant',
            'Truffle Pizza',
            'Roasted in Piplod',
          ]}
          textClassName="font-serif text-2xl italic text-[#38251E]/70"
        />
      </div>
    </PageTransition>
  );
}
