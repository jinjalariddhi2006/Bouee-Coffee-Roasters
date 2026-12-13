import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ScrollReveal } from './ScrollReveal';
import { LiquidImage } from './LiquidImage';

/**
 * One chapter of the origin story. The photograph drifts against the scroll,
 * its caption follows a little slower, and the editorial copy arrives in a
 * quiet sequence. Alternating sides keep the long-form read from repeating.
 */
export function StorySection({ chapter, index = 0 }) {
  const reverse = index % 2 === 1;
  const articleRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start end', 'end start'],
  });

  const imageDrift = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const captionDrift = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <article
      ref={articleRef}
      className="group border-t border-[#38251E]/14 py-14 lg:py-20"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <motion.div
          style={reduced ? undefined : { y: imageDrift }}
          className={`mx-auto w-full max-w-[460px] lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}
        >
          <div className="border border-[#38251E]/12 bg-[#FFFDF8] p-2.5 shadow-[0_22px_54px_-28px_rgba(36,25,20,0.34)]">
            <LiquidImage
              src={chapter.image}
              alt={chapter.imageAlt || chapter.title}
              className="aspect-[5/4]"
              imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.035]"
              delay={0.04}
            />
          </div>
          <motion.div
            style={reduced ? undefined : { y: captionDrift }}
            className="mt-3 flex items-center justify-between gap-4 px-0.5"
          >
            <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#38251E]/70">
              {chapter.imageAlt || chapter.title}
            </p>
            <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#9E5329]">
              Plate {String(index + 1).padStart(2, '0')}
            </span>
          </motion.div>
        </motion.div>

        <div className={`lg:col-span-7 ${reverse ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'}`}>
          <ScrollReveal>
            <div className="flex items-baseline justify-between gap-4">
              <p className="editorial-label text-[#9E5329]">{chapter.eyebrow}</p>
              <span className="font-serif text-4xl font-light leading-none text-[#38251E]/15">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.05] text-[#241914] sm:text-4xl lg:text-[2.7rem]">
              {chapter.title}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-5 border-l-2 border-[#B66F51]/60 pl-4 font-serif text-xl italic leading-snug text-[#38251E]/85 sm:text-[1.4rem]">
              {chapter.quote}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#38251E]/72 sm:text-[0.95rem]">
              {chapter.body.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <div className="mt-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[#B66F51]/55 transition-all duration-700 group-hover:w-20" />
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#38251E]/70">
                Chapter {String(index + 1).padStart(2, '0')} · Bouée
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </article>
  );
}
