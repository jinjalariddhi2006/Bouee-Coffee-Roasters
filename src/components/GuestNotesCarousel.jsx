import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { communityMoments } from '../data/brandData';
import { EDITORIAL_EASE } from './ScrollReveal';

function GuestNoteCard({ note, index, active = false, onClick }) {
  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-400 sm:p-7 ${
        active
          ? 'border-[#38251E]/14 bg-[#FFFDF8] shadow-[0_20px_50px_-28px_rgba(36,25,20,0.3)]'
          : 'cursor-pointer border-[#38251E]/10 bg-[#FFFDF8]/70 opacity-45 hover:opacity-75'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#38251E]/55">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-0.5 text-[#C8934A]" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
        </div>

        <p
          className={`mt-5 font-serif italic leading-relaxed text-[#241914] ${
            active ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}
        >
          {note.quote}
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#38251E]/10 pt-4">
        <div>
          <p className="text-sm font-semibold text-[#241914]">{note.author}</p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#38251E]/60">
            {note.context}
          </p>
        </div>

        {note.sourceUrl && (
          <a
            href={note.sourceUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`View ${note.author}'s post`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#38251E]/14 text-[#38251E]/70 transition-colors hover:border-[#9E5329] hover:text-[#9E5329]"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function GuestNotesCarousel({ notes = communityMoments, eyebrow = '06 · Guest Notes' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const total = notes.length;

  if (total === 0) return null;

  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  return (
    <section className="bg-[#F7F1E7] py-16 lg:py-24">
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="editorial-label text-[#9E5329]">{eyebrow}</p>
          <h2 className="type-section mt-5 font-normal text-[#241914]">
            Stories worth taking{' '}
            <span className="italic text-[#9E5329]">the long way for.</span>
          </h2>
          <p className="mt-3 text-sm text-[#38251E]/70 sm:text-base">
            Real guest notes from Piplod — unedited and kept as they were shared.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.85fr_1.15fr_0.85fr] lg:gap-6">
          <div className="hidden lg:block">
            <GuestNoteCard
              note={notes[prevIdx]}
              index={prevIdx}
              onClick={() => setActiveIndex(prevIdx)}
            />
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={notes[activeIndex].id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="h-full"
              >
                <GuestNoteCard note={notes[activeIndex]} index={activeIndex} active />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden lg:block">
            <GuestNoteCard
              note={notes[nextIdx]}
              index={nextIdx}
              onClick={() => setActiveIndex(nextIdx)}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIdx)}
            aria-label="Previous guest note"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#38251E]/20 text-[#38251E] transition-colors hover:border-[#241914] hover:bg-[#241914] hover:text-[#FFFDF8]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex(nextIdx)}
            aria-label="Next guest note"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#38251E]/20 text-[#38251E] transition-colors hover:border-[#241914] hover:bg-[#241914] hover:text-[#FFFDF8]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="ml-2 font-mono text-[10px] tracking-[0.18em] text-[#38251E]/65">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
