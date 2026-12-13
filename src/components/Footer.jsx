import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, ArrowUpRight, Globe, Clock, ArrowUp } from 'lucide-react';
import { DotMatrixWordmark } from './DotMatrixWordmark';
import { brandInfo } from '../data/brandData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#241914] text-[#F7F1E7]">
      <div className="mx-auto max-w-[1480px] px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        {/* 4-Column Editorial Footer Navigation (Video layout) */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Column 1: MENU */}
          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F1E7]/55">
              Menu
            </h2>
            <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F1E7]/85">
              {[
                { to: '/menu?category=specialty-coffee', label: 'Specialty Coffee' },
                { to: '/menu?category=cold-coffee', label: 'Cold Coffee' },
                { to: '/menu?category=matcha', label: 'Matcha Bar' },
                { to: '/menu?category=croissants', label: 'Bakery & Kitchen' },
                { to: '/menu?category=roastery-beans', label: 'Whole Beans' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block transition-colors hover:text-[#C98A6B]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: EXPLORE */}
          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F1E7]/55">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F7F1E7]/85">
              {[
                { to: '/', label: 'Home' },
                { to: '/story', label: 'Our Story' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/menu', label: 'Full Menu' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block transition-colors hover:text-[#C98A6B]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: VISIT US */}
          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F1E7]/55">
              Visit Us
            </h2>
            <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F7F1E7]/85">
              <li>
                <a
                  href={brandInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C98A6B]"
                >
                  <span>Rawalvasya Estate, Piplod</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C98A6B]" />
                </a>
              </li>
              <li className="flex items-center gap-2 text-[#F7F1E7]/65">
                <Clock className="h-3.5 w-3.5 text-[#C98A6B]" />
                <span>8:00 AM – 12:30 AM</span>
              </li>
              <li>
                <a
                  href={brandInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C98A6B]"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C98A6B]" />
                </a>
              </li>
              <li>
                <a
                  href={brandInfo.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C98A6B]"
                >
                  <span>Roastery Store</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C98A6B]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: CONNECT */}
          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F7F1E7]/55">
              Connect
            </h2>
            <p className="mt-5 font-mono text-[12px] tracking-[0.12em] text-[#FFFDF8]">
              {brandInfo.instagramHandle}
            </p>
            <p className="mt-1 text-xs text-[#F7F1E7]/60">
              Dine-In · Specialty Roastery · Fresh Daily
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 rounded border border-[#F7F1E7]/25 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFFDF8] transition-colors hover:border-[#C98A6B] hover:bg-[#C98A6B] hover:text-[#241914]"
              >
                <span>View Menu</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
              <Link
                to="/visit"
                className="inline-flex items-center gap-1.5 rounded border border-[#F7F1E7]/25 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFFDF8] transition-colors hover:border-[#C98A6B] hover:bg-[#C98A6B] hover:text-[#241914]"
              >
                <span>Visit Café</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={brandInfo.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Bouée on Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F1E7]/20 text-[#F7F1E7]/80 transition-colors hover:border-[#C98A6B] hover:text-[#C98A6B]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={brandInfo.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Bouée on Google Maps"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F1E7]/20 text-[#F7F1E7]/80 transition-colors hover:border-[#C98A6B] hover:text-[#C98A6B]"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href={brandInfo.websiteUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Bouée official website"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F1E7]/20 text-[#F7F1E7]/80 transition-colors hover:border-[#C98A6B] hover:text-[#C98A6B]"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Centered Divider & Tagline */}
        <div className="mt-14 border-t border-[#F7F1E7]/10 pt-7 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D8B382]/85">
            © BOUÉE {new Date().getFullYear()} · RAWALVASYA ESTATE, PIPLOD, SURAT · GOOD COFFEE, BEAUTIFUL MOMENTS
          </p>
        </div>

        {/* Interactive Particle Physics Wordmark */}
        <div className="relative mx-auto mt-6 max-w-[1160px] pb-2">
          <DotMatrixWordmark text="BOUÉE" />
        </div>

        {/* Bottom bar with subtle scroll-to-top square button */}
        <div className="mt-2 flex items-center justify-between gap-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#F7F1E7]/45">
            Sweep cursor across BOUÉE
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#F7F1E7] text-[#241914] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#C98A6B] hover:text-[#FFFDF8]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
