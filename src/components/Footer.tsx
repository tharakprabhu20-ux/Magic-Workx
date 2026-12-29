import React from 'react';
import { STUDIO_CONTACT } from '../data/magazineData';

const YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2B1622] text-[#F6F1EA]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-[#C2A275]/25 pb-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-magazine text-4xl font-medium tracking-wide text-[#F6F1EA] sm:text-5xl">
              Magic Workx
            </p>
            <p className="mt-2 text-xs tracking-[0.22em] text-[#C2A275] uppercase">
              Creative Studio · {STUDIO_CONTACT.location}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F6F1EA]/75">
              Thoughtful branding, digital builds, marketing, career support,
              staffing, and curated events—serving clients worldwide.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C2A275] uppercase">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F1EA]/80">
              {[
                ['Services', '#services'],
                ['About', '#about'],
                ['Concept Work', '#work'],
                ['Process', '#process'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="transition-colors hover:text-[#F2DCDD]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C2A275] uppercase">
              Direct
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F1EA]/80">
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="transition-colors hover:text-[#F2DCDD]"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${STUDIO_CONTACT.whatsappNumber}`}
                  className="transition-colors hover:text-[#F2DCDD]"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="text-[#F6F1EA]/70">{STUDIO_CONTACT.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-[#F6F1EA]/60 sm:flex-row">
          <p>© {YEAR} Magic Workx. All rights reserved.</p>
          <p>Srikakulam, Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
};
