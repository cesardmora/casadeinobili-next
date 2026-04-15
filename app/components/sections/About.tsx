'use client';

import { useI18n } from '@/lib/i18n/context';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function About() {
  const { t } = useI18n();
  const reveal1 = useScrollReveal();
  const reveal2 = useScrollReveal();
  const reveal3 = useScrollReveal();
  const reveal4 = useScrollReveal();
  const reveal5 = useScrollReveal();
  const revealImage = useScrollReveal();

  return (
    <section
      id="about"
      className="py-24 lg:py-40 px-6 lg:px-12 relative overflow-hidden"
      style={{ background: 'var(--ink)' }}
    >
      <div className="max-w-12xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: image */}
          <div
            ref={revealImage.ref}
            className={`reveal order-2 lg:order-1 ${revealImage.isVisible ? 'visible' : ''}`}
          >
            <div className="relative aspect-[4/5] overflow-hidden group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1555990793-da11153b2473?w=800&q=80"
                alt="Korčula old town"
                className="w-full h-full object-cover zoom-img"
                loading="lazy"
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-8"
                style={{
                  background: 'linear-gradient(to top, rgba(13,31,40,0.8), transparent)',
                }}
              >
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--patina-light)' }}
                >
                  Korčula, Croatia
                </p>
                <p
                  className="font-display text-lg mt-1"
                  style={{ color: 'var(--stone-light)' }}
                >
                  Where history becomes home
                </p>
              </div>
            </div>
          </div>

          {/* Right: content */}
          <div className="flex flex-col justify-center order-1 lg:order-2">
            <div
              ref={reveal1.ref}
              className={`reveal ${reveal1.isVisible ? 'visible' : ''}`}
            >
              <p
                className="text-xs tracking-widest uppercase mb-6"
                style={{ color: 'var(--stone)' }}
              >
                {t('about_eyebrow')}
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-tight mb-8" style={{ color: 'var(--stone)' }}>
                <span>{t('about_title_1')}</span>
                <br />
                <em className="italic" style={{ color: 'var(--stone-light)' }}>
                  {t('about_title_2')}
                </em>
              </h2>
            </div>

            {/* Stats grid - moved up */}
            <div
              ref={reveal2.ref}
              className={`reveal reveal-delay-2 ${reveal2.isVisible ? 'visible' : ''}`}
            >
              <div className="w-24 h-px mb-8" style={{ background: 'var(--patina)' }} />
              <p
                className="text-base lg:text-lg font-light leading-relaxed mb-6"
                style={{ color: 'var(--stone)' }}
              >
                {t('about_text1')}
              </p>
              <p
                className="text-base lg:text-lg font-light leading-relaxed mb-8"
                style={{ color: 'var(--stone)' }}
              >
                {t('about_text2')}
              </p>
            </div>

            {/* Airbnb banner */}
            <div
              ref={reveal3.ref}
              className={`reveal reveal-delay-3 ${reveal3.isVisible ? 'visible' : ''}`}
            >
              <a
                href="https://www.airbnb.de/rooms/1138104029716036612"
                target="_blank"
                rel="noopener"
                className="airbnb-banner inline-flex items-center gap-3 mb-10"
              >
                <div className="airbnb-dot" />
                <span className="text-sm font-light" style={{ color: 'var(--stone)' }}>
                  {t('about_airbnb')}
                </span>
              </a>
            </div>

            {/* Stats grid */}
            <div
              ref={reveal5.ref}
              className={`reveal reveal-delay-3 grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 pt-8 border-t`}
              style={{ borderColor: 'rgba(184,149,107,0.2)' }}
            >
              <div className="text-center">
                <p className="font-display text-3xl lg:text-4xl font-light mb-1" style={{ color: 'var(--patina)' }}>
                  XIV
                </p>
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--stone)', opacity: 0.7 }}
                >
                  {t('stat1_label')}
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl lg:text-4xl font-light mb-1" style={{ color: 'var(--patina)' }}>
                  4
                </p>
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--stone)', opacity: 0.7 }}
                >
                  {t('stat2_label')}
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl lg:text-4xl font-light mb-1" style={{ color: 'var(--patina)' }}>
                  130+
                </p>
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--stone)', opacity: 0.7 }}
                >
                  {t('stat3_label')}
                </p>
              </div>
              <div className="text-center">
                <p className="font-display text-3xl lg:text-4xl font-light mb-1" style={{ color: 'var(--patina)' }}>
                  40m
                </p>
                <p
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--stone)', opacity: 0.7 }}
                >
                  {t('stat4_label')}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div
              ref={reveal4.ref}
              className={`reveal reveal-delay-4 ${reveal4.isVisible ? 'visible' : ''}`}
            >
              <a href="/en/about" className="btn-editorial inline-block">
                {t('about_btn')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
