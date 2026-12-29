import React, { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const ParallaxBand: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[58vh] items-center overflow-hidden bg-[#2B1622] py-20"
    >
      <motion.img
        src={`${import.meta.env.BASE_URL}images/band-1.webp`}
        alt="Bright creative studio workspace with desks and natural light"
        loading="lazy"
        style={reduced ? undefined : { y, scale: 1.15 }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#2B1622]/75"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#C2A275] uppercase">
          Let’s Collaborate
        </p>
        <h2 className="mt-4 font-magazine text-4xl leading-tight font-medium text-[#F6F1EA] sm:text-6xl">
          Have an idea worth{' '}
          <em className="italic font-normal text-[#F2DCDD]">building</em>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F6F1EA]/85 sm:text-base">
          Whether you are launching a brand, refreshing a website, or curating
          an event, we would love to hear what you are planning.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C65D7B] px-8 py-4 text-sm font-semibold text-[#F6F1EA] shadow-lg transition-transform duration-300 hover:scale-[1.03]"
        >
          <span>Start a conversation</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};
