import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, ArrowUpRight, Instagram, Clock } from 'lucide-react';
import { BoueeLogo } from './BoueeLogo';
import { Magnetic } from './Magnetic';
import { brandInfo } from '../data/brandData';
import { EDITORIAL_EASE } from './ScrollReveal';

const navLinks = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/menu', label: 'Menu', index: '02' },
  { to: '/story', label: 'Our Story', index: '03' },
  { to: '/gallery', label: 'Gallery', index: '04' },
  { to: '/visit', label: 'Visit Us', index: '05' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#38251E]/10 bg-[#F7F1E7]/95 py-2.5 shadow-[0_10px_30px_-24px_rgba(36,25,20,0.45)] backdrop-blur-md'
            : 'border-b border-[#38251E]/8 bg-[#F7F1E7]/80 py-4 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Brand mark */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B66F51]"
            aria-label="Bouée Coffee Roasters home"
          >
            <BoueeLogo
              variant="dark"
              className={`w-auto transition-all duration-500 group-hover:opacity-80 ${
                scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-10'
              }`}
            />
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className="group relative py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex items-center gap-1.5 transition-colors ${
                        isActive
                          ? 'text-[#9E5329]'
                          : 'text-[#38251E]/70 hover:text-[#241914]'
                      }`}
                    >
                      <span className="font-mono text-[8px] tracking-normal opacity-45">
                        {link.index}
                      </span>
                      {link.label}
                    </span>
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#B66F51] transition-transform duration-500 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right cluster */}
          <div className="hidden items-center gap-5 lg:flex">
            <span className="hidden items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#38251E]/70 xl:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#B66F51]" />
              Piplod · Surat
            </span>
            <Link
              to="/visit"
              className="group inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38251E]/75 transition-colors hover:text-[#241914]"
            >
              <span className="link-line">Find Us</span>
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
            </Link>
            <Magnetic strength={0.2}>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 border border-[#38251E] bg-[#38251E] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFDF8] transition-colors duration-300 hover:border-[#9E5329] hover:bg-[#9E5329]"
              >
                Explore the Menu
              </Link>
            </Magnetic>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#38251E]/20 text-[#38251E] transition-colors hover:border-[#38251E] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-[#F7F1E7] px-6 pb-10 pt-24 text-[#38251E] lg:hidden"
          >
            <p className="editorial-label text-[#9E5329]">Menu · Navigate</p>

            <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: EDITORIAL_EASE }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `group flex items-baseline justify-between gap-4 border-b border-[#38251E]/12 py-4 ${
                        isActive ? 'text-[#9E5329]' : 'text-[#38251E]'
                      }`
                    }
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tracking-normal opacity-45">
                        {link.index}
                      </span>
                      <span className="font-serif text-[2.1rem] leading-none tracking-tight">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 opacity-40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto space-y-5 border-t border-[#38251E]/12 pt-6 text-sm text-[#38251E]/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B66F51]" />
                <p className="leading-relaxed">{brandInfo.shortAddress}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B66F51]" />
                <p>
                  <span className="text-[#241914]">Breakfast</span> · 8–11 AM
                  <br />
                  <span className="text-[#241914]">Café</span> · 8 AM – 12:30 AM
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={brandInfo.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E5329]"
                >
                  <Instagram className="h-4 w-4" />
                  {brandInfo.instagramHandle}
                </a>
                <a
                  href={brandInfo.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38251E]/70"
                >
                  Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
