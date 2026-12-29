import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_LIST } from '../data/magazineData';
import { ImageWipe, TextReveal, TiltCard } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectService: (title: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="services" className="bg-[#F6F1EA] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <TextReveal className="flex flex-col justify-between gap-6 border-b border-[#C2A275]/35 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C65D7B] uppercase">
              Capabilities
            </p>
            <h2 className="mt-3 font-magazine text-4xl font-medium text-[#2B1622] sm:text-5xl">
              Six disciplines, crafted with warmth.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#2B1622]/75">
            Tap or hover any card to reveal deliverables and start a direct
            enquiry.
          </p>
        </TextReveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => {
            const isOpen = expandedId === service.id;
            return (
              <ImageWipe key={service.id} delay={idx * 0.05}>
                <TiltCard className="h-full">
                  <article
                    onMouseEnter={() => setExpandedId(service.id)}
                    onMouseLeave={() => setExpandedId(null)}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#C2A275]/30 bg-white/75 shadow-[0_14px_38px_rgba(43,22,34,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(43,22,34,0.11)]"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2B1622]/70 via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-[#F6F1EA]/92 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#2B1622] uppercase">
                        {service.tag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isOpen ? null : service.id)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-3 text-left"
                        >
                          <h3 className="font-magazine text-3xl font-medium text-[#2B1622]">
                            {service.title}
                          </h3>
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C2A275]/50 text-[#2B1622] transition-colors group-hover:bg-[#C65D7B] group-hover:text-[#F6F1EA]">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </button>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#2B1622]/80">
                          {service.summary}
                        </p>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <ul className="mt-4 space-y-2 border-t border-[#C2A275]/25 pt-4 text-xs text-[#2B1622]/80">
                                {service.deliverables.map((d) => (
                                  <li key={d} className="flex items-start gap-2">
                                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C65D7B]" />
                                    <span>{d}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="mt-6 border-t border-[#C2A275]/25 pt-4">
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className="text-xs font-semibold tracking-wide text-[#C65D7B] uppercase transition-opacity hover:opacity-75"
                        >
                          Enquire about {service.title} →
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </ImageWipe>
            );
          })}
        </div>
      </div>
    </section>
  );
};
