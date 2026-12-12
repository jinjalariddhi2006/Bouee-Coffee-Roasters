import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal, EditorialImageReveal } from './ScrollReveal';

export function FeaturedDish({
  eyebrow,
  title,
  description,
  notes = [],
  image,
  alt,
  reverse = false,
  to = '/menu',
  linkLabel = 'See on Menu',
  aspect = 'aspect-[4/5]',
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="group overflow-hidden border border-[#38251E]/10 bg-[#FFFDF8] p-2.5">
          <EditorialImageReveal
            src={image}
            alt={alt || title}
            aspectClassName={aspect}
          />
        </div>
      </div>

      <ScrollReveal
        className={`lg:col-span-6 ${reverse ? 'lg:order-1 lg:pr-6' : 'lg:pl-6'}`}
        delay={0.08}
      >
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9E5329]">
            {eyebrow}
          </p>
        )}
        <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#241914] sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[#38251E]/80 sm:text-base">
          {description}
        </p>

        {notes.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {notes.map((note) => (
              <span
                key={note}
                className="border border-[#38251E]/15 bg-[#FFFDF8] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#38251E]/80"
              >
                {note}
              </span>
            ))}
          </div>
        )}

        <div className="mt-7">
          <Link
            to={to}
            className="group inline-flex items-center gap-2 border-b border-[#38251E] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#38251E] transition hover:border-[#B66F51] hover:text-[#9E5329]"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
