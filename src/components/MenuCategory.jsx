import React from 'react';
import {
  FeaturedMenuCard,
  EditorialPairItem,
  CompactMenuItem,
  RoasteryBeanCard,
} from './MenuItem';
import { ScrollReveal } from './ScrollReveal';
import { menuCategories } from '../data/menuData';

export function MenuCategory({ category, items }) {
  if (!items || items.length === 0) return null;

  const order = String(
    Math.max(
      1,
      menuCategories.findIndex((cat) => cat.id === category.id)
    )
  ).padStart(2, '0');

  return (
    <section id={`cat-${category.id}`} className="scroll-mt-32">
      <ScrollReveal className="border-t border-[#38251E]/16 pt-7">
        <div className="flex items-start justify-between gap-8">
          <div className="max-w-3xl">
            <p className="editorial-label text-[#9E5329]">
              {order} · {items.length} {items.length === 1 ? 'selection' : 'selections'}
            </p>
            <h2 className="type-section mt-5 font-normal text-balance text-[#241914]">
              {category.label}
            </h2>
            {category.subtitle && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#38251E]/75">
                {category.subtitle}
              </p>
            )}
          </div>
          <span
            aria-hidden="true"
            className="vertical-text hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.26em] text-[#38251E]/70 lg:block"
          >
            {category.shortLabel}
          </span>
        </div>
      </ScrollReveal>

      <div className="mt-9">
        {/* Editorial photograph grid */}
        {category.layoutStyle === 'featured-grid' && (
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <FeaturedMenuCard
                key={item.id}
                item={item}
                index={index}
                featured={index === 0 && items.length >= 3 && Boolean(item.image)}
              />
            ))}
          </div>
        )}

        {/* Alternating spreads */}
        {category.layoutStyle === 'editorial-pair' && (
          <div className="border-t border-[#38251E]/10">
            {items.map((item, index) => (
              <EditorialPairItem key={item.id} item={item} index={index} />
            ))}
          </div>
        )}

        {/* Compact café ledger */}
        {category.layoutStyle === 'compact-list' && (
          <div className="grid gap-x-12 border-t border-[#38251E]/10 md:grid-cols-2">
            {items.map((item, index) => (
              <CompactMenuItem key={item.id} item={item} index={index} />
            ))}
          </div>
        )}

        {/* Whole-bean ledger */}
        {category.layoutStyle === 'roastery-ledger' && (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#38251E]/12 py-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#38251E]/70">
                Small-batch releases · Roasted on our Probat
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5E6B52]">
                All prices in INR · 220g packs
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {items.map((item, index) => (
                <RoasteryBeanCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
