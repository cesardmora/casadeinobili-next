'use client';

import { useI18n } from '@/lib/i18n/context';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { TranslationKey } from '@/lib/i18n/dictionaries';

const islandPanels = [
  {
    icon: '⚓',
    titleKey: 'isl1_title',
    textKey: 'isl1_text',
    image: 'https://images.unsplash.com/photo-1555990793-da11153b2473?w=900&q=80',
  },
  {
    icon: '🍷',
    titleKey: 'isl2_title',
    textKey: 'isl2_text',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?w=900&q=80',
  },
  {
    icon: '⛵',
    titleKey: 'isl3_title',
    textKey: 'isl3_text',
    image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=80',
  },
];

export default function Island() {
  const { t } = useI18n();
  const headerReveal = useScrollReveal();
  const panelsReveal = useScrollReveal();

  return (
    <section
      id="island"
      className="py-24 lg:py-32 px-6 lg:px-12"
      style={{ background: 'var(--adriatic)' }}
    >
      <div className="max-w-12xl mx-auto">
        {/* Header */}
        <div
          ref={headerReveal.ref}
          className={`text-center mb-16 reveal ${headerReveal.isVisible ? 'visible' : ''}`}
        >
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: 'var(--patina)' }}
          >
            {t('isl_eyebrow')}
          </p>
          <h2
            className="font-display text-4xl md:text-5xl lg:text-6xl font-light whitespace-pre-line"
            style={{ color: 'var(--stone-light)' }}
          >
            {t('isl_title')}
          </h2>
        </div>

        {/* Panels grid */}
        <div
          ref={panelsReveal.ref}
          className={`grid md:grid-cols-3 gap-0 reveal ${panelsReveal.isVisible ? 'visible' : ''}`}
        >
          {islandPanels.map((panel) => (
            <div
              key={panel.titleKey}
              className="relative overflow-hidden group cursor-pointer"
              style={{ height: '520px' }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center zoom-bg"
                style={{
                  backgroundImage: `url('${panel.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              <div
                className="absolute inset-0"
                style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
                <div className="text-3xl mb-4">{panel.icon}</div>
                <h3
                  className="font-display text-2xl font-light mb-3"
                  style={{ color: 'var(--stone-light)' }}
                >
                  {t(panel.titleKey as TranslationKey)}
                </h3>
                <div className="w-8 h-px mb-4" style={{ background: 'var(--patina)' }} />
                <p
                  className="text-sm font-light leading-relaxed"
                  style={{ color: 'var(--stone)', opacity: 0.8 }}
                >
                  {t(panel.textKey as TranslationKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
