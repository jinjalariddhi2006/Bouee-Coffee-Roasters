import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_EASE } from './ScrollReveal';

export function PriceDisplay({ item, compact = false }) {
  if (item.priceStatus === 'verified' && typeof item.priceINR === 'number') {
    return (
      <div className={`text-right ${compact ? '' : 'shrink-0'}`}>
        <span className="font-serif text-xl font-medium text-[#241914] sm:text-2xl">
          ₹{item.priceINR.toLocaleString('en-IN')}
        </span>
        {!compact && (
          <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.16em] text-[#5E6B52]">
            Verified · {item.priceSource || 'Bouée store'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`text-right ${compact ? '' : 'shrink-0'}`}>
      <span
        className={`inline-block border border-[#38251E]/15 text-[#38251E]/75 ${
          compact
            ? 'px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em]'
            : 'px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em]'
        }`}
      >
        In-café menu
      </span>
    </div>
  );
}

/**
 * Photographic signature card. No card chrome — a framed photograph, an
 * editorial caption, and a price note. The lead item becomes a wide spread.
 */
export function FeaturedMenuCard({ item, index = 0, featured = false }) {
  const [hovered, setHovered] = useState(false);
  const hasSecondary = Boolean(item.secondaryImage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.25), ease: EDITORIAL_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group flex h-full flex-col ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-8' : ''}`}
    >
      {item.image && (
        <div
          data-no-reveal
          className={`relative overflow-hidden bg-[#E9DDCC] ${
            featured ? 'aspect-[4/3] sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]' : 'aspect-[4/5]'
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[950ms] ease-out ${
              hasSecondary
                ? hovered
                  ? 'scale-[1.02] opacity-0'
                  : 'scale-100 opacity-100'
                : 'scale-100 opacity-100 group-hover:scale-[1.045]'
            }`}
          />
          {hasSecondary && (
            <img
              src={item.secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1000ms] ease-out ${
                hovered ? 'scale-100 opacity-100' : 'scale-[1.045] opacity-0'
              }`}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {item.badge && (
            <span className="absolute left-3 top-3 bg-[#241914]/85 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFFDF8] backdrop-blur">
              {item.badge}
            </span>
          )}
          {hasSecondary && (
            <span className="absolute bottom-3 right-3 font-mono text-[8px] uppercase tracking-[0.14em] text-[#FFFDF8]/70 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              Hover · detail
            </span>
          )}
        </div>
      )}

      <div className={`flex flex-1 flex-col justify-between ${featured ? 'pt-5 lg:col-span-5 lg:py-2' : 'pt-4'}`}>
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              {!item.image && item.badge && (
                <span className="mb-2 inline-block font-mono text-[9px] uppercase tracking-[0.18em] text-[#9E5329]">
                  {item.badge}
                </span>
              )}
              <h3
                className={`font-serif font-normal leading-tight text-[#241914] transition-colors duration-300 group-hover:text-[#9E5329] ${
                  featured ? 'text-3xl sm:text-4xl' : 'text-2xl'
                }`}
              >
                {item.name}
              </h3>
            </div>
            <PriceDisplay item={item} />
          </div>

          <p className={`mt-2.5 leading-relaxed text-[#38251E]/72 ${featured ? 'max-w-md text-sm sm:text-base' : 'text-sm'}`}>
            {item.description}
          </p>

          {item.tastingNotes?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
              {item.tastingNotes.map((note) => (
                <span
                  key={note}
                  className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#38251E]/70"
                >
                  {note}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#38251E]/12 pt-3 text-[10px] text-[#38251E]/70 transition-colors duration-500 group-hover:border-[#B66F51]/40">
          <span className="font-mono uppercase tracking-[0.1em]">{item.dietary}</span>
          {item.sourceUrl && (
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.1em] text-[#9E5329] transition-colors hover:text-[#241914]"
            >
              Post
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Alternating editorial spread for richer, image-led categories.
 */
export function EditorialPairItem({ item, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const reverse = index % 2 === 1;
  const hasSecondary = Boolean(item.secondaryImage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.18), ease: EDITORIAL_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group grid items-center gap-6 border-b border-[#38251E]/12 py-9 transition-colors duration-500 last:border-b-0 hover:border-[#B66F51]/35 sm:grid-cols-12 sm:gap-10 lg:py-12"
    >
      {item.image ? (
        <div className={`sm:col-span-5 ${reverse ? 'sm:order-2' : ''}`}>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#E9DDCC]" data-no-reveal>
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[950ms] ease-out ${
                hasSecondary && hovered ? 'scale-[1.02] opacity-0' : 'scale-100 opacity-100 group-hover:scale-[1.04]'
              }`}
            />
            {hasSecondary && (
              <img
                src={item.secondaryImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1000ms] ease-out ${
                  hovered ? 'scale-100 opacity-100' : 'scale-[1.045] opacity-0'
                }`}
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18100C]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
            {item.badge || 'From the Bouée kitchen'}
          </p>
        </div>
      ) : null}

      <div className={`${item.image ? `sm:col-span-7 ${reverse ? 'sm:order-1 sm:pr-2' : 'sm:pl-2'}` : 'sm:col-span-12'}`}>
        <div className="flex items-baseline justify-between gap-5">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-3xl font-light leading-none text-[#38251E]/45">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="font-serif text-2xl font-normal leading-tight text-[#241914] transition-colors duration-300 group-hover:text-[#9E5329] sm:text-[1.9rem]">
              {item.name}
            </h3>
          </div>
          <PriceDisplay item={item} />
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#38251E]/72">
          {item.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {item.tastingNotes?.map((note) => (
              <span
                key={note}
                className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#38251E]/70"
              >
                {note}
              </span>
            ))}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#38251E]/70">
            {item.dietary}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Compact café ledger row with a dotted price leader.
 */
export function CompactMenuItem({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.18), ease: EDITORIAL_EASE }}
      className="group border-b border-[#38251E]/12 py-4 transition-colors duration-500 hover:border-[#B66F51]/35"
    >
      <div className="flex items-start gap-4">
        {item.image && (
          <div className="h-12 w-12 shrink-0 overflow-hidden bg-[#E9DDCC] sm:h-14 sm:w-14" data-no-reveal>
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h3 className="shrink-0 font-serif text-xl font-normal leading-tight text-[#241914] transition-colors duration-300 group-hover:text-[#9E5329] sm:text-[1.35rem]">
              {item.name}
            </h3>
            <span className="ledger-leader hidden flex-1 transition-colors duration-500 group-hover:border-[#B66F51]/60 sm:block" aria-hidden="true" />
            <PriceDisplay item={item} compact />
          </div>

          <p className="mt-1 text-sm leading-relaxed text-[#38251E]/75">{item.description}</p>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[9px] text-[#38251E]/70">
            {item.badge && (
              <span className="font-mono uppercase tracking-[0.12em] text-[#9E5329]">{item.badge}</span>
            )}
            {item.tastingNotes?.[0] && (
              <span className="font-mono uppercase tracking-[0.1em]">
                {item.tastingNotes.slice(0, 2).join(' · ')}
              </span>
            )}
            <span className="font-mono uppercase tracking-[0.1em]">{item.dietary}</span>
            {item.sourceUrl && (
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-[#9E5329] hover:text-[#241914]"
              >
                Post
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Whole-bean retail card. Verified online prices only.
 */
export function RoasteryBeanCard({ item, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.2), ease: EDITORIAL_EASE }}
      className="group grid border border-[#38251E]/14 bg-[#FFFDF8] transition-colors duration-500 hover:border-[#9E5329]/45 sm:grid-cols-[0.85fr_1.15fr]"
    >
      {item.image && (
        <div className="overflow-hidden bg-[#E9DDCC]" data-no-reveal>
          <div className="aspect-[4/3] h-full sm:aspect-auto sm:min-h-[230px]">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-[1.045]"
            />
          </div>
        </div>
      )}

      <div className="flex flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#9E5329]">
              {item.badge}
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#38251E]/70">
              220g
            </span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-normal leading-tight text-[#241914] transition-colors duration-300 group-hover:text-[#9E5329]">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#38251E]/68">{item.description}</p>
          <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.13em] text-[#38251E]/70">
            {item.tastingNotes?.join(' · ')}
          </p>
        </div>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#38251E]/12 pt-3">
          <span className="font-mono text-[8px] uppercase tracking-[0.13em] text-[#38251E]/70">
            {item.dietary}
          </span>
          <PriceDisplay item={item} />
        </div>
      </div>
    </motion.article>
  );
}
