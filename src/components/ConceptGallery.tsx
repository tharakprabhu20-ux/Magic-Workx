import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  CONCEPT_FILTERS,
  CONCEPT_GALLERY,
  type ConceptFilter,
} from '../data/magazineData';
import { TextReveal } from './MotionPrimitives';

export const ConceptGallery: React.FC = () => {
  const [filter, setFilter] = useState<ConceptFilter>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items =
    filter === 'All'
      ? CONCEPT_GALLERY
      : CONCEPT_GALLERY.filter((c) => c.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + items.length) % items.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  return (
    <section id="work" className="bg-[#F6F1EA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <TextReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C65D7B] uppercase">
              Concept Work
            </p>
            <h2 className="mt-3 font-magazine text-4xl font-medium text-[#2B1622] sm:text-5xl">
              Visual directions, ready to explore.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#2B1622]/75">
            These moodboards and visual studies are labelled{' '}
            <strong className="font-semibold text-[#2B1622]">Concept work</strong>{' '}
            to illustrate style and craft—not completed client commissions.
          </p>
        </TextReveal>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {CONCEPT_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                aria-pressed={active}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  active
                    ? 'bg-[#2B1622] text-[#F6F1EA]'
                    : 'border border-[#C2A275]/45 bg-white/60 text-[#2B1622]/80 hover:border-[#2B1622]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Photo Gallery */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group overflow-hidden rounded-3xl border border-[#C2A275]/30 bg-white/75 shadow-[0_12px_32px_rgba(43,22,34,0.06)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open full-screen view of ${item.title}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-[#F2DCDD] px-3 py-1 text-[11px] font-semibold text-[#2B1622]">
                    {item.label}
                  </span>
                  <span className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#2B1622]/80 text-[#F6F1EA] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="p-6">
                  <p className="text-[11px] font-semibold tracking-wider text-[#C65D7B] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-magazine text-2xl font-medium text-[#2B1622]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B1622]/75">
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-screen Lightbox Viewer */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1622]/92 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close viewer"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C2A275]/45 bg-[#2B1622] text-[#F6F1EA]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
              }}
              aria-label="Previous concept"
              className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#C2A275]/45 bg-[#2B1622] text-[#F6F1EA] sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl overflow-hidden rounded-3xl border border-[#C2A275]/35 bg-[#F6F1EA] shadow-2xl"
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-full object-cover"
              />
              <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-block rounded-full bg-[#F2DCDD] px-3 py-0.5 text-[11px] font-semibold text-[#2B1622]">
                    {activeItem.label}
                  </span>
                  <h3 className="mt-2 font-magazine text-3xl font-medium text-[#2B1622]">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#2B1622]/75">
                    {activeItem.caption}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#C65D7B]">
                  {lightboxIdx + 1} / {items.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % items.length);
              }}
              aria-label="Next concept"
              className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#C2A275]/45 bg-[#2B1622] text-[#F6F1EA] sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
