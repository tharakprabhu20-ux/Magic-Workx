import React from 'react';
import { PROCESS_PHOTOS } from '../data/magazineData';
import { ImageWipe, TextReveal } from './MotionPrimitives';

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      className="border-t border-[#C2A275]/30 bg-[#F6F1EA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <TextReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C65D7B] uppercase">
            How We Work
          </p>
          <h2 className="mt-3 font-magazine text-4xl font-medium text-[#2B1622] sm:text-5xl">
            Four deliberate stages.
          </h2>
        </TextReveal>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_PHOTOS.map((step, idx) => (
            <ImageWipe key={step.number} delay={idx * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#C2A275]/30 bg-white/70 shadow-[0_10px_28px_rgba(43,22,34,0.05)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#2B1622]/85 px-3 py-1 font-magazine text-xs font-semibold text-[#F6F1EA]">
                    {step.number}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-magazine text-3xl font-medium text-[#2B1622]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2B1622]/80">
                    {step.description}
                  </p>
                </div>
              </article>
            </ImageWipe>
          ))}
        </div>
      </div>
    </section>
  );
};
