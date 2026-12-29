import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact Us', href: '#contact' },
];

export const IronpeakLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <a href="#home" className={`group inline-flex items-center gap-3 ${className}`}>
    <div className="relative flex h-10 w-10 items-center justify-center rounded border border-steel-400/25 bg-charcoal-800 shadow-inner transition-colors group-hover:border-forge-500/70">
      {/* Custom I-Beam Geometric Mark */}
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6 text-steel-100 transition-transform duration-300 group-hover:scale-105"
        fill="none"
      >
        <path d="M5 6H27V10H19V22H27V26H5V22H13V10H5V6Z" fill="currentColor" />
        <path d="M13 10H19V22H13V10Z" fill="#F97316" />
      </svg>
    </div>
    <div className="flex flex-col leading-none">
      <span className="font-display text-xl font-extrabold tracking-wider text-white">
        IRONPEAK <span className="text-forge-500">STEEL</span>
      </span>
      <span className="font-mono text-[10px] tracking-[0.22em] text-steel-400">
        STRUCTURAL &amp; INDUSTRIAL
      </span>
    </div>
  </a>
);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-charcoal border-b border-metallic py-3 shadow-2xl shadow-black/50'
          : 'bg-gradient-to-b from-charcoal-950/90 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <IronpeakLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-steel-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded bg-forge-500 px-5 py-2.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-forge-500/25 transition-all hover:bg-forge-600 hover:shadow-forge-500/40"
          >
            Request a Quote
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded border border-metallic bg-charcoal-800/80 p-2 text-steel-200 transition hover:border-forge-500/60 hover:text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-charcoal overflow-hidden border-b border-metallic lg:hidden"
          >
            <div className="space-y-1 px-4 pb-6 pt-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-steel-200 transition hover:bg-charcoal-800 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#quote"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded bg-forge-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-forge-600"
                >
                  Request a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
