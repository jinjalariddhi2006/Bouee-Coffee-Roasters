import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Instagram, Globe, Navigation, ArrowRight } from 'lucide-react';
import { brandInfo } from '../data/brandData';
import { ScrollReveal } from './ScrollReveal';

export function VisitSection({ compact = false, eyebrow = '09 · Visit Us' }) {
  return (
    <section className={`border-t border-[#38251E]/12 bg-[#F7F1E7] ${compact ? 'py-20 lg:py-28' : 'py-14 lg:py-20'}`}>
      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy & details */}
          <ScrollReveal immediate={!compact} className="lg:col-span-5">
            <p className="editorial-label text-[#9E5329]">{eyebrow}</p>
            <h2 className="type-section mt-6 font-normal text-balance text-[#241914]">
              Your table is
              <span className="block italic text-[#9E5329]">waiting in Piplod.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#38251E]/75 sm:text-base">
              Ground floor of Rawalvasya Estate, along Maharana Pratap Road — a short turn from
              Lalbhai Contractor Stadium. Come for the roast, stay for the room.
            </p>

            <div className="mt-8 divide-y divide-[#38251E]/12 border-y border-[#38251E]/14">
              <div className="flex gap-4 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5329]" />
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#38251E]/70">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#241914]">{brandInfo.address}</p>
                </div>
              </div>

              <div className="flex gap-4 py-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5329]" />
                <div className="flex-1">
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#38251E]/70">
                    Hours
                  </p>
                  <div className="mt-2 space-y-1.5 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[#241914]">Rise &amp; Tide breakfast</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#38251E]/70">
                        8 – 11 AM
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[#241914]">Café &amp; roastery</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#38251E]/70">
                        8 AM – 12:30 AM
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#38251E]/70">
                    {brandInfo.hours.cafeHoursNote}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 py-4">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5329]" />
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#38251E]/70">
                    Official channels
                  </p>
                  <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#38251E]/75">
                    {brandInfo.contactNote}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    <a
                      href={brandInfo.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9E5329] hover:text-[#241914]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      {brandInfo.instagramHandle}
                    </a>
                    <a
                      href={brandInfo.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9E5329] hover:text-[#241914]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Bean store
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={brandInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#38251E] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:bg-[#9E5329]"
              >
                <Navigation className="h-4 w-4" />
                Get directions
              </a>
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 border border-[#38251E]/25 px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E] transition-colors hover:border-[#38251E]"
              >
                <span>Browse the menu</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Map */}
          <ScrollReveal immediate={!compact} delay={0.08} className="lg:col-span-7">
            <div className="border border-[#38251E]/14 bg-[#FFFDF8] p-2">
              <div className={`relative overflow-hidden bg-[#E9DDCC] ${compact ? 'min-h-[360px]' : 'min-h-[440px]'} h-full`}>
                <iframe
                  title="Bouée Coffee Roasters Piplod Surat map"
                  src={brandInfo.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full border-0 grayscale-[25%] contrast-[0.96] lg:min-h-[440px]"
                  allowFullScreen
                />
                <div className="pointer-events-none absolute left-3 top-3 bg-[#FFFDF8]/95 px-3 py-2 shadow-sm backdrop-blur">
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-[#9E5329]">
                    Bouée · Piplod
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#241914]">Rawalvasya Estate</p>
                </div>
              </div>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {[
                { label: 'Landmark', value: 'Lalbhai Stadium' },
                { label: 'Region', value: 'Surat 395007' },
                { label: 'Breakfast', value: 'Daily, 8–11 AM' },
              ].map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-3 border border-[#38251E]/12 px-3 py-2.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#38251E]/70">
                    {fact.label}
                  </span>
                  <span className="text-right text-[11px] font-medium text-[#241914]">{fact.value}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
