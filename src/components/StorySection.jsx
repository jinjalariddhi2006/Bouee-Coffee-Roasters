import React from 'react';
import { ScrollReveal } from './ScrollReveal';

export function StorySection({ chapter, index = 0 }) {
  const reverse = index % 2 === 1;

  return (
    <article className="group border-t border-[#38251E]/14 py-14 lg:py-20">
      <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
          <div className="overflow-hidden bg-[#E9DDCC]">
            <div className="aspect-[4/5]">
              <img
                src={chapter.image}
                alt={chapter.imageAlt || chapter.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.035]"
              />
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
              {chapter.imageAlt || chapter.title}
            </p>
            <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#38251E]/70">
              Plate {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>

        <ScrollReveal
          className={`lg:col-span-6 ${reverse ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'}`}
          delay={0.06}
        >
          <div className="flex items-baseline justify-between gap-4">
            <p className="editorial-label text-[#9E5329]">{chapter.eyebrow}</p>
            <span className="font-serif text-4xl font-light leading-none text-[#38251E]/15">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.05] text-[#241914] sm:text-4xl lg:text-[2.7rem]">
            {chapter.title}
          </h2>

          <p className="mt-5 border-l-2 border-[#B66F51]/60 pl-4 font-serif text-xl italic leading-snug text-[#38251E]/85 sm:text-[1.4rem]">
            {chapter.quote}
          </p>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#38251E]/72 sm:text-[0.95rem]">
            {chapter.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </article>
  );
}
