import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/magazineData';

export const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [reduced]);

  const current = HERO_SLIDES[index];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden bg-[#2B1622] pt-28 pb-16 sm:pb-24"
    >
      {/* Crossfading photo slideshow with slow Ken Burns zoom */}
      <AnimatePresence mode="sync">
        <motion.img
          key={current.image}
          src={current.image}
          alt={current.alt}
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Deep plum editorial overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#2B1622]/92 via-[#2B1622]/60 to-[#2B1622]/45"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-8">
          {/* Light panel holding exact MW logo */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-3.5 rounded-2xl border border-[#C2A275]/45 bg-[#F6F1EA] px-4 py-2.5 shadow-lg"
          >
            <img
              src={`${import.meta.env.BASE_URL}mw-logo.png`}
              alt="Magic Workx MW logo"
              className="h-9 w-auto object-contain"
            />
            <span className="h-5 w-[1px] bg-[#C2A275]/50" />
            <span className="text-xs font-semibold tracking-[0.14em] text-[#2B1622] uppercase">
              Magic Workx · Creative Studio
            </span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="font-magazine text-5xl leading-[0.98] font-medium text-[#F6F1EA] sm:text-7xl lg:text-[5.25rem]"
          >
            Your brand,{' '}
            <em className="font-magazine italic font-normal text-[#F2DCDD]">
              beautifully
            </em>{' '}
            built.
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#F6F1EA]/85 sm:text-lg"
          >
            A creative and digital studio in Srikakulam, Andhra Pradesh—crafting
            identities, websites, campaigns, talent pathways, and curated events
            for clients worldwide.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#C65D7B] px-7 py-3.5 text-sm font-semibold text-[#F6F1EA] shadow-lg transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Start a project</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-[#C2A275]/75 bg-[#2B1622]/40 px-7 py-3.5 text-sm font-semibold text-[#F6F1EA] backdrop-blur-sm transition-colors hover:bg-[#F6F1EA] hover:text-[#2B1622]"
            >
              Explore services
            </a>
          </motion.div>
        </div>

        {/* Slide indicators */}
        <div className="flex items-center gap-2.5 lg:col-span-4 lg:justify-end">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.image}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Show slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === index ? 'w-10 bg-[#C65D7B]' : 'w-4 bg-[#F6F1EA]/40 hover:bg-[#F6F1EA]/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
