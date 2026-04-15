'use client';

import { useI18n } from '@/lib/i18n/context';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const properties = [
  {
    name: 'The XIV Century Duplex',
    tagline: 'Gothic palace in the heart of the old town',
    century: 'XIV',
    image: '/images/property_01.webp',
    guests: '6 guests · 3 bedrooms',
    slug: 'xiv-century-duplex',
    airbnbUrl: 'https://www.airbnb.com/rooms/1138104029716036612',
  },
  {
    name: 'The Renaissance Palace',
    tagline: 'Noble residence with cathedral views',
    century: 'XV',
    image: '/images/property_02.webp',
    guests: '8 guests · 4 bedrooms',
    slug: 'renaissance-palace',
  },
  {
    name: 'The KPK House',
    tagline: '40 meters from the Adriatic sea',
    century: 'XVI',
    image: '/images/property_03.webp',
    guests: '4 guests · 2 bedrooms',
    slug: 'kpk-house',
  },
  {
    name: 'The Venetian Tower',
    tagline: 'Coming Soon',
    century: 'XVII',
    image: '/images/property_04.webp',
    slug: 'venetian-towers',
    comingSoon: true,
  },
];

export default function Collection() {
  const { t, locale } = useI18n();
  const headerReveal = useScrollReveal();

  return (
    <section
      id="collection"
      className="py-24 lg:py-32 px-6 lg:px-12"
      style={{ background: 'var(--dark)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div
          ref={headerReveal.ref}
          className={`mb-16 lg:mb-20 reveal ${headerReveal.isVisible ? 'visible' : ''}`}
        >
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--stone)' }}>
            {t('collection_eyebrow')}
          </p>
          <div className="flex items-end justify-between gap-8">
            <h2
              className="font-display text-4xl md:text-5xl font-light whitespace-pre-line"
              style={{ color: 'var(--stone)' }}
            >
              {t('collection_title')}
            </h2>
            <div className="hidden md:block w-32 h-px" style={{ background: 'var(--stone-light)' }} />
          </div>
        </div>

        {/* Properties grid */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
          {properties.map((property, idx) => (
            <PropertyCard key={property.slug} property={property} index={idx} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PropertyCard({ property, index, locale }: { property: typeof properties[0]; index: number; locale: string }) {
  if (property.comingSoon) {
    return (
      <div
        className="property-card h-96 lg:h-[500px] reveal reveal-delay-4"
        style={{ background: 'var(--adriatic-deep)' }}
      >
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center p-8">
          <span
            className="text-xs tracking-widest uppercase mb-6"
            style={{ color: 'var(--patina)' }}
          >
            Coming Soon
          </span>
          <h3
            className="font-display text-3xl lg:text-4xl font-light mb-4"
            style={{ color: 'var(--stone-light)' }}
          >
            {property.name}
          </h3>
          <div className="w-12 h-px mb-4" style={{ background: 'var(--patina)' }} />
          <p className="text-sm font-light max-w-xs" style={{ color: 'var(--stone)', opacity: 0.6 }}>
            {property.tagline}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`property-card h-96 lg:h-[500px] reveal reveal-delay-${Math.min(index + 1, 4)} relative overflow-hidden group cursor-pointer`}
    >
      <img
        src={property.image}
        alt={property.name}
        className="property-image absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />

      {/* Overlay with info */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 lg:p-10">
        {property.century && (
          <span className="century-badge mb-4 w-fit">
            <span>{property.century}</span>
          </span>
        )}

        <h3
          className="property-title font-display text-3xl lg:text-4xl font-light mb-2"
          style={{ color: 'var(--stone-light)' }}
        >
          {property.name}
        </h3>
        <div className="property-line mb-4" />

        {property.tagline && (
          <p className="text-sm font-light mb-4 max-w-xs" style={{ color: 'var(--stone)', opacity: 0.8 }}>
            {property.tagline}
          </p>
        )}

        {property.guests && (
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: 'var(--patina-light)' }}
          >
            {property.guests}
          </p>
        )}

        {/* Buttons */}
        <div className="flex gap-3 flex-wrap">
          <a
            href={`/${locale}/estates/${property.slug}`}
            className="text-xs tracking-widest uppercase px-4 py-2 border"
            style={{ borderColor: 'rgba(245,242,237,0.4)', color: 'var(--stone-light)' }}
          >
            View property →
          </a>

          {property.airbnbUrl && (
            <a
              href={property.airbnbUrl}
              target="_blank"
              rel="noopener"
              className="text-xs tracking-widest uppercase px-4 py-2"
              style={{ background: 'var(--patina)', color: 'var(--stone-light)' }}
            >
              Book on Airbnb →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
