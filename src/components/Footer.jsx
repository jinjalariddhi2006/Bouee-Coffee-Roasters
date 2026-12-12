import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, ArrowUpRight, Globe, Clock } from 'lucide-react';
import { BoueeLogo } from './BoueeLogo';
import { Marquee } from './Marquee';
import { brandInfo } from '../data/brandData';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#241914] text-[#F7F1E7]">
      <div className="border-b border-[#F7F1E7]/10 py-5">
        <Marquee
          duration={44}
          tone="light"
          items={[
            <span key="a" className="font-serif text-3xl italic leading-none text-[#E9DDCC]/80 sm:text-4xl">
              A Little More Than Just Coffee
            </span>,
            <span key="b" className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C98A6B]">
              Roasted in Piplod, Surat
            </span>,
            <span key="c" className="font-serif text-3xl italic leading-none text-[#E9DDCC]/80 sm:text-4xl">
              Rooted in Origin
            </span>,
            <span key="d" className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C98A6B]">
              Since October 2025
            </span>,
          ]}
        />
      </div>

      <div className="mx-auto max-w-[1480px] px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Manifesto */}
          <div className="lg:col-span-4">
            <BoueeLogo variant="light" className="h-11 w-auto" />
            <p className="mt-6 max-w-md font-serif text-[1.7rem] italic leading-snug text-[#E9DDCC]">
              “A café is just four walls. Until you walk in.”
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F7F1E7]/65">
              Surat’s experiential specialty coffee roastery and all-day café. Four families,
              one Probat roaster, and an unhurried kitchen in the heart of Piplod.
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C98A6B]">
              {brandInfo.pronunciation}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {/* Explore */}
            <div>
              <h2 className="editorial-label text-[#C98A6B]">Explore</h2>
              <ul className="mt-5 space-y-3 text-sm text-[#F7F1E7]/75">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/menu', label: 'The Menu' },
                  { to: '/story', label: 'Our Story' },
                  { to: '/gallery', label: 'Gallery' },
                  { to: '/visit', label: 'Visit Us' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 transition-colors hover:text-[#FFFDF8]"
                    >
                      <span className="link-line">{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 -rotate-45 opacity-0 transition-all duration-300 group-hover:rotate-0 group-hover:opacity-60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visit */}
            <div>
              <h2 className="editorial-label text-[#C98A6B]">Find Us</h2>
              <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-[#F7F1E7]/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B66F51]" />
                <span>{brandInfo.address}</span>
              </p>
              <div className="mt-5 space-y-2 border-t border-[#F7F1E7]/10 pt-4 text-xs text-[#F7F1E7]/70">
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B66F51]" />
                  <span>
                    Breakfast · 8–11 AM
                    <br />
                    Café · {brandInfo.hours.cafeHours}
                  </span>
                </p>
              </div>
            </div>

            {/* Connect */}
            <div>
              <h2 className="editorial-label text-[#C98A6B]">Connect</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={brandInfo.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#F7F1E7]/80 transition-colors hover:text-[#FFFDF8]"
                  >
                    <Instagram className="h-4 w-4 text-[#B66F51]" />
                    <span>{brandInfo.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={brandInfo.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#F7F1E7]/80 transition-colors hover:text-[#FFFDF8]"
                  >
                    <Globe className="h-4 w-4 text-[#B66F51]" />
                    <span>{brandInfo.websiteLabel}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={brandInfo.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#F7F1E7]/80 transition-colors hover:text-[#FFFDF8]"
                  >
                    <MapPin className="h-4 w-4 text-[#B66F51]" />
                    <span>Open in Google Maps</span>
                  </a>
                </li>
              </ul>
              <a
                href={brandInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 border border-[#F7F1E7]/25 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors hover:border-[#B66F51] hover:bg-[#B66F51]"
              >
                Get Directions
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 select-none overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 760 190" className="h-auto w-full" focusable="false">
            <text
              x="0"
              y="150"
              fontFamily="'Cormorant Garamond', serif"
              fontSize="200"
              fontWeight="300"
              letterSpacing="-6"
              fill="#F7F1E7"
              fillOpacity="0.06"
            >
              BOUÉE
            </text>
          </svg>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-[#F7F1E7]/10 pt-6 text-[11px] uppercase tracking-[0.14em] text-[#F7F1E7]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Bouée Coffee Roasters &amp; Café · Piplod, Surat</p>
          <p>Rooted in origin · Small-batch roasted in Surat</p>
        </div>
      </div>
    </footer>
  );
}
