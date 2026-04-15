'use client';

import { useI18n } from '@/lib/i18n/context';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero-section h-screen min-h-[700px] relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="hero-bg absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, var(--adriatic-deep) 0%, var(--adriatic) 50%, #2a4a5a 100%)',
          zIndex: 0,
        }}
      />

      {/* Hero Image */}
      <img
        src="https://images.unsplash.com/photo-1555990793-da11153b2473?w=1600&q=80"
        alt="Case dei Nobili - Korčula aerial view"
        className="hero-img-desktop absolute inset-0 w-full h-full object-cover opacity-50 block"
        style={{ zIndex: 1 }}
      />

      {/* Overlay */}
      <div
        className="hero-overlay absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 70% 30%, rgba(184, 149, 107, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse 60% 80% at 20% 80%, rgba(26, 58, 74, 0.3) 0%, transparent 50%)`,
          zIndex: 2,
        }}
      />

      {/* SVG Pattern */}
      <div
        className="hero-pattern absolute inset-0"
        style={{
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23B8956B' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
          zIndex: 3,
        }}
        aria-hidden="true"
      />

      {/* Decorative coat of arms - using SVG placeholder */}
      <div
        className="absolute inset-0 flex items-center justify-center z-[10] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          width="189"
          height="189"
          viewBox="0 0 189 189"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.05 }}
        >
          <path
            d="M94.5 0L189 47.25V141.75L94.5 189L0 141.75V47.25L94.5 0Z"
            stroke="white"
            strokeWidth="2"
          />
          <path
            d="M94.5 30L159 62.25V126.75L94.5 159L30 126.75V62.25L94.5 30Z"
            stroke="white"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full text-center">
          <p
            className="text-xs tracking-widest uppercase mb-8 opacity-60"
            style={{ color: 'var(--stone)' }}
          >
            {t('hero_location')}
          </p>

          <h1
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8"
            style={{ color: 'var(--stone-light)' }}
          >
            <span>{t('hero_title_1')}</span>{' '}
            <em
              className="font-normal"
              style={{ color: 'var(--patina-light)' }}
            >
              {t('hero_title_2')}
            </em>
          </h1>

          <p
            className="text-lg md:text-xl font-light leading-relaxed mb-12 max-w-2xl mx-auto whitespace-pre-line"
            style={{ color: 'var(--stone)' }}
          >
            {t('hero_subtitle')}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <a
              href="#collection"
              className="inline-block px-10 py-4 text-xs tracking-widest uppercase border transition-colors duration-300 bg-[var(--stone-bg)] hover:bg-[var(--stone-hover-bg)]"
              style={{
                borderColor: 'rgba(184,149,107,0.5)',
                color: 'var(--stone-light)',
              }}
            >
              {t('hero_cta1')}
            </a>

            <a
              href="#weddings"
              className="inline-block px-10 py-4 text-xs tracking-widest uppercase border transition-colors duration-300 bg-[var(--stone-bg)] hover:bg-[var(--stone-hover-bg)]"
              style={{
                borderColor: 'rgba(184,149,107,0.5)',
                color: 'var(--stone-light)',
              }}
            >
              {t('hero_cta2')}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-4 opacity-50">
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: 'var(--stone)' }}
          >
            {t('hero_scroll')}
          </span>
          <div
            className="w-px h-16 relative overflow-hidden"
            style={{ background: 'rgba(245,242,237,0.3)' }}
          >
            <div
              className="absolute top-0 left-0 w-full h-1/2 animate-pulse"
              style={{ background: 'var(--patina)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
