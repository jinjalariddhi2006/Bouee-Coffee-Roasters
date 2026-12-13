import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Flame, Mountain, MapPin } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { StorySection } from '../components/StorySection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeading } from '../components/SectionHeading';
import { ParallaxImage } from '../components/ParallaxImage';
import { LineSpiral } from '../components/LineSpiral';
import { BadgeSeal } from '../components/BadgeSeal';
import { Marquee } from '../components/Marquee';
import { Magnetic } from '../components/Magnetic';
import { storyChapters, originPartners, brandInfo } from '../data/brandData';

const roasteryStages = [
  {
    step: 'Stage 01',
    icon: Mountain,
    title: 'Estate harvest & hand sorting',
    copy: 'High-elevation cherries grown above 1,200 metres in Chikmagalur, Tamil Nadu, Ethiopia and Uganda — hand-sorted and sun-dried on raised beds.',
    image: '/assets/ambience/green-bean-hand-sort.jpg',
  },
  {
    step: 'Stage 02',
    icon: Flame,
    title: 'Probat small-batch roasting',
    copy: 'Each green micro-lot is profiled and small-batch roasted inside our Piplod roastery, so coffee reaches the cup within days of peak roast.',
    image: '/assets/coffee/probat-cooling-tray.jpg',
  },
  {
    step: 'Stage 03',
    icon: Compass,
    title: 'Precision pour & cupping',
    copy: 'Brewed as a manual V60, steeped twenty hours cold, dripped over nine hours in the Dutch tower, or cupped together around the bar.',
    image: '/assets/ambience/cupping-table.jpg',
  },
];

export default function Story() {
  return (
    <PageTransition
      title="Our Story & Origins — Bouée Coffee Roasters & Café"
      description="Explore Bouée's coffee philosophy, partnerships with Ratnagiri Estate and Chamundi Curing Works, Chikmagalur harvests, and Surat's first experiential Probat roastery."
    >
      {/* Editorial header */}
      <section className="relative overflow-hidden paper-grain bg-[#F7F1E7] pb-14 pt-32 lg:pb-20 lg:pt-36">
        <div className="pointer-events-none absolute -right-44 top-12 hidden h-[560px] w-[560px] opacity-[0.12] lg:block">
          <LineSpiral lines={5} density={420} />
        </div>

        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <ScrollReveal immediate className="lg:col-span-7">
              <p className="editorial-label text-[#9E5329]">Our Story · {brandInfo.pronunciation}</p>
              <h1 className="type-hero mt-7 font-normal text-[#241914]">
                Before the cup,
                <span className="block italic text-[#9E5329]">there is a voyage.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#38251E]/78 sm:text-lg">
                Bouée was born in Surat from a simple observation: specialty coffee should never
                feel intimidating or rushed. Four families came together to build an experiential
                roastery where farm transparency, fresh roasting and warm hospitality sit side by
                side.
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.08} className="lg:col-span-5">
              <div className="flex items-start justify-between gap-5 border-t border-[#38251E]/20 pt-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9E5329]">
                    From the founding notes
                  </p>
                  <p className="mt-3 max-w-sm font-serif text-xl italic leading-snug text-[#241914]">
                    “Bouée exists to remove the guessing game from coffee. Four families, one shared
                    mission: making specialty coffee intentional and accessible, from roast to cup.”
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#38251E]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-[#9E5329]" />
                      Piplod, Surat
                    </span>
                    <span>Opened {brandInfo.openingDate}</span>
                  </div>
                </div>
                <BadgeSeal size={108} tone="dark" className="hidden shrink-0 sm:block" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Hero triptych (balanced modern editorial frames) */}
      <section className="bg-[#F7F1E7] pb-8">
        <div className="mx-auto grid max-w-[1340px] gap-5 px-5 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            {
              src: '/assets/ambience/ratnagiri-estate-entry.jpg',
              alt: 'Ratnagiri Estate entrance shaded by coffee trees',
              caption: 'Ratnagiri Estate · Chikmagalur',
            },
            {
              src: '/assets/coffee/probat-roaster-moody.jpg',
              alt: 'The Probat coffee roaster at Bouée, Piplod',
              caption: 'The Probat · Piplod roastery',
            },
            {
              src: '/assets/interior/barista-counter-overhead.jpg',
              alt: 'Overhead view of the Bouée espresso and cold brew bar',
              caption: 'The bar · Rawalvasya Estate',
            },
          ].map((frame, index) => (
            <div key={frame.src} className={index === 1 ? 'sm:-mt-4' : ''}>
              <div className="border border-[#38251E]/12 bg-[#FFFDF8] p-2 shadow-[0_18px_44px_-28px_rgba(36,25,20,0.35)]">
                <ParallaxImage
                  src={frame.src}
                  alt={frame.alt}
                  className="aspect-[5/4]"
                  range={18}
                  priority={index === 0}
                />
              </div>
              <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#38251E]/70">
                {frame.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Four chapters */}
      <section className="bg-[#F7F1E7] px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1480px]">
          {storyChapters.map((chapter, index) => (
            <StorySection key={chapter.id} chapter={chapter} index={index} />
          ))}
        </div>
      </section>

      {/* Origins */}
      <section className="relative overflow-hidden bg-[#241914] py-20 text-[#F7F1E7] lg:py-28">
        <div className="pointer-events-none absolute inset-0 paper-grain-dark opacity-60" />
        <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              tone="light"
              eyebrow="Origin transparency"
              title="The estates and people"
              accent="behind every cup"
              description="We partner closely with Indian estate pioneers and high-altitude international lots, so every roast honours soil, varietal and producer craft."
              className="max-w-2xl"
            />
            <p className="hidden max-w-[12rem] border-l border-[#E9DDCC]/20 pl-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[#E9DDCC]/60 lg:block">
              Four origins.
              <br />
              One roastery.
              <br />
              Roasted in Piplod.
            </p>
          </div>

          <div className="mt-12">
            {originPartners.map((partner, index) => {
              const reverse = index % 2 === 1;
              return (
                <ScrollReveal
                  key={partner.estate}
                  className="grid items-center gap-7 border-t border-[#E9DDCC]/12 py-9 lg:grid-cols-12 lg:gap-12 lg:py-11"
                >
                  <div className={`mx-auto w-full max-w-[420px] lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden border border-[#E9DDCC]/15 bg-[#38251E] p-2 shadow-[0_22px_50px_-28px_rgba(0,0,0,0.55)]">
                      <div className="aspect-[5/4] overflow-hidden">
                        <img
                          src={partner.image}
                          alt={partner.estate}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-2xl font-light text-[#9E5329]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-serif text-3xl font-normal leading-tight text-[#FFFDF8]">
                          {partner.estate}
                        </h3>
                      </div>
                      <span className="hidden max-w-[12rem] text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.14em] text-[#9E5329] sm:block">
                        {partner.region}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#E9DDCC]/60 sm:hidden">
                      {partner.region}
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#E9DDCC]/60">
                      {partner.mentor}
                    </p>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E9DDCC]/78">
                      {partner.story}
                    </p>
                    <div className="mt-5 grid gap-2 border-t border-[#E9DDCC]/12 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-[#E9DDCC]/55 sm:grid-cols-2">
                      <p>
                        <span className="text-[#9E5329]">Varietals</span> · {partner.varietals}
                      </p>
                      <p>
                        <span className="text-[#9E5329]">Processes</span> · {partner.processes}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#FFFDF8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Inside the roastery"
              title="How we craft"
              accent="every batch"
              description="From the estate bed to the cup, three stages — and no shortcuts."
              index="03"
            />
            <Link
              to="/menu?category=roastery-beans"
              className="group inline-flex items-center gap-2 self-start bg-[#38251E] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329] sm:self-auto"
            >
              Whole-bean releases
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
            {roasteryStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <ScrollReveal key={stage.step} delay={index * 0.07} className="group relative">
                  <div className="absolute inset-x-0 top-0 h-px bg-[#38251E]/12" />
                  <div className="flex items-center justify-between pt-4">
                    <span className="font-serif text-[3rem] font-light leading-none text-[#38251E]/12">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9E5329]">
                      <Icon className="h-3.5 w-3.5" />
                      {stage.step}
                    </span>
                  </div>
                  <div className="mt-4 overflow-hidden border border-[#38251E]/12 bg-[#FFFDF8] p-2 shadow-sm">
                    <div className="aspect-[5/4] overflow-hidden bg-[#E9DDCC]">
                      <img
                        src={stage.image}
                        alt={stage.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-tight text-[#241914]">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#38251E]/75">{stage.copy}</p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-y border-[#38251E]/12 bg-[#E9DDCC]/55 py-16">
        <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <ScrollReveal className="lg:col-span-7">
              <p className="editorial-label text-[#9E5329]">The next chapter</p>
              <h2 className="mt-5 font-serif text-3xl font-normal leading-tight text-[#241914] sm:text-4xl">
                The best way to understand Bouée is to
                <span className="italic text-[#9E5329]"> sit at one of our tables.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Magnetic strength={0.16}>
                <Link
                  to="/menu"
                  className="group inline-flex items-center gap-2 bg-[#38251E] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
                >
                  Explore the menu
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link
                to="/visit"
                className="inline-flex items-center gap-2 border border-[#38251E]/30 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:border-[#38251E]"
              >
                Plan your visit
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="bg-[#FFFDF8] py-4">
        <Marquee
          duration={50}
          items={[
            'Ratnagiri Estate',
            'Chamundi Curing Works',
            'Ammikulavi · Tamil Nadu',
            'Sidama · Ethiopia',
            'Jinja · Uganda',
            'Probat · Piplod',
          ]}
          textClassName="font-serif text-2xl italic text-[#38251E]/70"
        />
      </div>
    </PageTransition>
  );
}
