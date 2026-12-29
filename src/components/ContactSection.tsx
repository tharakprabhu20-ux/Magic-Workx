import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { SERVICES_LIST, STUDIO_CONTACT } from '../data/magazineData';
import { ImageWipe, TextReveal } from './MotionPrimitives';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (val: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedService,
  onServiceChange,
}) => {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [message, setMessage] = useState('');
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const service = selectedService || SERVICES_LIST[0].title;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello Magic Workx!',
      `Name: ${name.trim()}`,
      `Business / Brand: ${business.trim() || 'Not specified'}`,
      `Service: ${service}`,
      `Message: ${message.trim()}`,
    ];
    const url = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-[#F6F1EA] py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Photo */}
        <ImageWipe className="lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[#C2A275]/35 bg-white p-2.5 shadow-[0_20px_50px_rgba(43,22,34,0.08)]">
            <img
              src={`${import.meta.env.BASE_URL}images/contact-1.webp`}
              alt="Studio consultation around a warm wooden table with laptop and notes"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-2xl object-cover"
            />
          </div>
        </ImageWipe>

        {/* Form */}
        <TextReveal className="lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#C65D7B] uppercase">
            Contact Us
          </p>
          <h2 className="mt-3 font-magazine text-4xl font-medium text-[#2B1622] sm:text-5xl">
            Write to us on WhatsApp.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2B1622]/75">
            Fill in your brief below and we will open WhatsApp to{' '}
            <strong className="font-semibold text-[#2B1622]">
              {STUDIO_CONTACT.phoneDisplay}
            </strong>{' '}
            with your message ready to send.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5 rounded-3xl border border-[#C2A275]/35 bg-white/80 p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="block text-xs font-semibold tracking-wider text-[#2B1622] uppercase"
                >
                  Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-[#C2A275]/45 bg-[#F6F1EA]/60 px-4 py-3 text-sm text-[#2B1622] placeholder:text-[#2B1622]/45 focus:border-[#C65D7B] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="c-biz"
                  className="block text-xs font-semibold tracking-wider text-[#2B1622] uppercase"
                >
                  Business / Brand
                </label>
                <input
                  id="c-biz"
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Optional"
                  className="mt-2 w-full rounded-xl border border-[#C2A275]/45 bg-[#F6F1EA]/60 px-4 py-3 text-sm text-[#2B1622] placeholder:text-[#2B1622]/45 focus:border-[#C65D7B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="c-service"
                className="block text-xs font-semibold tracking-wider text-[#2B1622] uppercase"
              >
                Service
              </label>
              <select
                id="c-service"
                value={service}
                onChange={(e) => onServiceChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#C2A275]/45 bg-[#F6F1EA]/60 px-4 py-3 text-sm text-[#2B1622] focus:border-[#C65D7B] focus:outline-none"
              >
                {SERVICES_LIST.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Multiple Services">Multiple Services</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="c-msg"
                className="block text-xs font-semibold tracking-wider text-[#2B1622] uppercase"
              >
                Project Brief *
              </label>
              <textarea
                id="c-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your idea, timeline, or goals..."
                className="mt-2 w-full rounded-xl border border-[#C2A275]/45 bg-[#F6F1EA]/60 px-4 py-3 text-sm text-[#2B1622] placeholder:text-[#2B1622]/45 focus:border-[#C65D7B] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C65D7B] px-7 py-3.5 text-sm font-semibold text-[#F6F1EA] shadow-md transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </button>

            {waUrl && (
              <p className="text-xs text-[#2B1622]/80">
                WhatsApp message prepared —{' '}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C65D7B] underline"
                >
                  click here if it didn’t open
                </a>
                .
              </p>
            )}
          </form>
        </TextReveal>
      </div>
    </section>
  );
};
