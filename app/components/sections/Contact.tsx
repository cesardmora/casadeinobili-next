'use client';

import { useI18n } from '@/lib/i18n/context';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Contact() {
  const { t } = useI18n();
  const reveal = useScrollReveal();

  return (
    <section
      id="contact"
      className="py-32 lg:py-40 px-6 lg:px-12"
      style={{ background: 'var(--ink)' }}
    >
      <div
        ref={reveal.ref}
        className={`max-w-3xl mx-auto text-center reveal ${reveal.isVisible ? 'visible' : ''}`}
      >
        {/* Eyebrow */}
        <p
          className="text-xs tracking-widest uppercase mb-6"
          style={{ color: 'var(--patina)' }}
        >
          {t('contact_eyebrow')}
        </p>

        {/* Title */}
        <h2
          className="font-display text-4xl md:text-5xl lg:text-6xl font-light mb-8"
          style={{ color: 'var(--stone-light)' }}
        >
          Bookings &amp; <em style={{ color: 'var(--patina-light)' }}>Enquiries</em>
        </h2>

        {/* Divider */}
        <div className="w-16 h-px mx-auto mb-10" style={{ background: 'var(--patina)' }} />

        {/* Text */}
        <p
          className="text-base lg:text-lg font-light leading-relaxed mb-10 max-w-xl mx-auto"
          style={{ color: 'var(--stone)', opacity: 0.7 }}
        >
          {t('contact_text')}
        </p>

        {/* Email */}
        <a
          href="mailto:case.dei.nobili@vongriesheim.com"
          className="inline-block font-display text-xl md:text-2xl font-light hover:underline mb-4"
          style={{ color: 'var(--stone-light)' }}
        >
          case.dei.nobili@vongriesheim.com
        </a>

        {/* Phone */}
        <p className="text-sm font-light mb-4">
          <a
            href="tel:+385996551938"
            className="hover:underline"
            style={{ color: 'var(--stone)', opacity: 0.7 }}
          >
            {t('contact_email_label')} +385 996 551 938
          </a>
        </p>

        {/* Note */}
        <p
          className="text-xs tracking-widest uppercase mt-2"
          style={{ color: 'var(--patina)', opacity: 0.6 }}
        >
          {t('contact_note')}
        </p>
      </div>
    </section>
  );
}
