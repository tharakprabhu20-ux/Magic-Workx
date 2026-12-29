import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C2A275]/30 bg-[#F6F1EA]/95 shadow-sm backdrop-blur-md'
          : 'bg-[#2B1622]/25 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        {/* MW logo on light panel */}
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-14 items-center justify-center rounded-lg border border-[#C2A275]/35 bg-[#F6F1EA] px-1.5 py-1 shadow-xs">
            <img
              src={`${import.meta.env.BASE_URL}mw-logo.png`}
              alt="Magic Workx MW logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span
            className={`text-xs font-semibold tracking-[0.08em] uppercase transition-colors sm:text-sm ${
              scrolled ? 'text-[#2B1622]' : 'text-[#F6F1EA]'
            }`}
          >
            Magic Workx
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-[#2B1622]/80 hover:text-[#C65D7B]'
                  : 'text-[#F6F1EA]/90 hover:text-[#F2DCDD]'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#C65D7B] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F6F1EA] transition-opacity hover:opacity-90"
          >
            Start a project
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C2A275]/45 bg-[#F6F1EA] text-[#2B1622] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#C2A275]/25 bg-[#F6F1EA] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#2B1622] hover:bg-[#F2DCDD]/50"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#C65D7B] px-5 py-3 text-center text-sm font-semibold text-[#F6F1EA]"
              >
                Start a project
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
