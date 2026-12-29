import React from 'react';
import { ImageWipe, TextReveal } from './MotionPrimitives';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-y border-[#C2A275]/30 bg-[#F2DCDD]/40 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Overlapping Photo Collage */}
        <div className="relative mx-auto grid w-full max-w-xl grid-cols-12 gap-4 lg:col-span-6">
          <ImageWipe className="col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#C2A275]/35 bg-[#F6F1EA] p-2 shadow-lg">
              <img
                src={`${import.meta.env.BASE_URL}images/about-1.webp`}
                alt="Creative professional working at a warm wooden office desk"
                loading="lazy"
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
            </div>
          </ImageWipe>

          <ImageWipe delay={0.12} className="col-span-5 mt-10">
            <div className="overflow-hidden rounded-3xl border border-[#C2A275]/35 bg-[#F6F1EA] p-2 shadow-lg">
              <img
                src={`${import.meta.env.BASE_URL}images/about-2.webp`}
                alt="Overhead view of collaborative laptop and notebook workspace"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="-ml-8 mt-4 overflow-hidden rounded-3xl border border-[#C2A275]/40 bg-[#F6F1EA] p-2 shadow-xl">
              <img
                src={`${import.meta.env.BASE_URL}images/about-3.webp`}
                alt="Creative studio shelf with camera, sketches, and tactile supplies"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </ImageWipe>
        </div>

        {/* Editorial Copy */}
        <TextReveal className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C65D7B] uppercase">
            About the Studio
          </p>
          <h2 className="mt-3 font-magazine text-4xl leading-[1.08] font-medium text-[#2B1622] sm:text-5xl">
            Rooted in Srikakulam.{' '}
            <em className="italic font-normal text-[#C65D7B]">Built</em> for
            brands everywhere.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#2B1622]/85">
            Magic Workx brings brand strategy, visual design, modern web builds,
            career readiness, staffing, and curated gifting together under one
            attentive roof.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#2B1622]/80">
            We keep communication direct, scopes clear, and craft personal—so
            every project feels considered from the first conversation to launch.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C2A275]/35 pt-6 text-xs font-medium text-[#2B1622]/80">
            <span>Clear scope</span>
            <span>Direct collaboration</span>
            <span>Room to grow</span>
          </div>
        </TextReveal>
      </div>
    </section>
  );
};
