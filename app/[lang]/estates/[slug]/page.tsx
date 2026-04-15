import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { Locale } from '@/types';

const properties = [
  {
    name: 'The XIV Century Duplex',
    tagline: 'Gothic palace in the heart of the old town',
    century: 'XIV',
    image: '/images/property_01.webp',
    guests: 6,
    bedrooms: 3,
    slug: 'xiv-century-duplex',
    airbnbUrl: 'https://www.airbnb.com/rooms/1138104029716036612',
    description:
      'A stunning Gothic palace dating back to the 14th century, nestled in the heart of Korčula\'s old town. This duplex residence has been carefully restored to preserve its original stone arches, vaulted ceilings, and noble proportions while offering every modern comfort. Spread across two floors, the property features three spacious bedrooms, a fully equipped kitchen, and a living area that opens onto views of the medieval streets below.',
    features: [
      'Original 14th-century stone arches',
      'Vaulted ceilings throughout',
      'Fully restored noble proportions',
      'Modern kitchen & amenities',
      'Air conditioning',
      'Wi-Fi throughout',
    ],
  },
  {
    name: 'The Renaissance Palace',
    tagline: 'Noble residence with cathedral views',
    century: 'XV',
    image: '/images/property_02.webp',
    guests: 8,
    bedrooms: 4,
    slug: 'renaissance-palace',
    airbnbUrl: undefined,
    description:
      'A magnificent 15th-century noble residence offering breathtaking views of the Cathedral of St. Mark. This Renaissance palace combines the grandeur of its era with thoughtful modern restoration. Four elegant bedrooms, soaring ceilings, and period details create an atmosphere of timeless sophistication in the heart of Korčula\'s historic center.',
    features: [
      'Cathedral views',
      'Renaissance-era architecture',
      'Four elegant bedrooms',
      'Period architectural details',
      'Modern amenities',
      'Central old town location',
    ],
  },
  {
    name: 'The KPK House',
    tagline: '40 meters from the Adriatic sea',
    century: 'XVI',
    image: '/images/property_03.webp',
    guests: 4,
    bedrooms: 2,
    slug: 'kpk-house',
    airbnbUrl: undefined,
    description:
      'Just 40 meters from the crystal-clear waters of the Adriatic, the KPK House is a charming 16th-century residence that perfectly blends seaside living with historic character. This intimate two-bedroom home features original stone walls, a cozy interior courtyard, and easy access to the waterfront promenade and the old town\'s winding streets.',
    features: [
      '40m from the Adriatic sea',
      'Original 16th-century stonework',
      'Interior courtyard',
      'Two cozy bedrooms',
      'Waterfront promenade access',
      'Fully equipped kitchen',
    ],
  },
  {
    name: 'The Venetian Tower',
    tagline: 'Coming Soon',
    century: 'XVII',
    image: '/images/property_04.webp',
    guests: 0,
    bedrooms: 0,
    slug: 'venetian-towers',
    airbnbUrl: undefined,
    comingSoon: true,
    description:
      'A 17th-century tower house with panoramic views over the Adriatic and the old town rooftops. Currently under restoration, the Venetian Tower will soon join the Case dei Nobili collection as a unique vertical residence steeped in maritime history.',
    features: [],
  },
];

type Props = {
  params: { lang: Locale; slug: string };
};

export function generateStaticParams() {
  const locales = ['es', 'en', 'hr'];
  return locales.flatMap((lang) =>
    properties.map((property) => ({
      lang,
      slug: property.slug,
    }))
  );
}

export function generateMetadata({ params }: Props): Metadata {
  const property = properties.find((p) => p.slug === params.slug);
  if (!property) return {};

  return {
    title: `${property.name} | Case dei Nobili`,
    description: property.tagline,
  };
}

export default function EstatePage({ params }: Props) {
  const property = properties.find((p) => p.slug === params.slug);

  if (!property) {
    notFound();
  }

  const isComingSoon = 'comingSoon' in property && property.comingSoon;

  return (
    <section className="min-h-screen" style={{ background: 'var(--dark)' }}>
      {/* Hero image */}
      <div className="relative h-[60vh] lg:h-[70vh] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(18,22,25,0.3) 0%, rgba(18,22,25,0.8) 100%)',
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-16 max-w-7xl mx-auto">
          {property.century && (
            <span className="century-badge mb-4 w-fit">
              <span>{property.century}</span>
            </span>
          )}
          <h1
            className="font-display text-4xl md:text-6xl lg:text-7xl font-light mb-4"
            style={{ color: 'var(--stone-light)' }}
          >
            {property.name}
          </h1>
          <p
            className="text-lg md:text-xl font-light max-w-xl"
            style={{ color: 'var(--stone)', opacity: 0.8 }}
          >
            {property.tagline}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 lg:px-12 py-16 lg:py-24 max-w-7xl mx-auto">
        {isComingSoon ? (
          <div className="text-center py-16">
            <div className="w-24 h-px mx-auto mb-8" style={{ background: 'var(--patina)' }} />
            <p
              className="text-xl font-light max-w-lg mx-auto"
              style={{ color: 'var(--stone)', opacity: 0.7 }}
            >
              This property is currently under restoration and will soon join the Case dei Nobili
              collection.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main description */}
            <div className="lg:col-span-2">
              <div className="w-24 h-px mb-8" style={{ background: 'var(--patina)' }} />
              <p
                className="text-lg font-light leading-relaxed mb-8"
                style={{ color: 'var(--stone)', opacity: 0.85 }}
              >
                {property.description}
              </p>

              {/* Features */}
              {property.features.length > 0 && (
                <div className="mt-12">
                  <h3
                    className="text-xs tracking-widest uppercase mb-6"
                    style={{ color: 'var(--patina)' }}
                  >
                    Features & Amenities
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {property.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm font-light flex items-center gap-3"
                        style={{ color: 'var(--stone)', opacity: 0.8 }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: 'var(--patina)' }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div
                className="p-8 border"
                style={{ borderColor: 'rgba(184,149,107,0.2)' }}
              >
                <h3
                  className="text-xs tracking-widest uppercase mb-6"
                  style={{ color: 'var(--patina)' }}
                >
                  Property Details
                </h3>

                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'rgba(184,149,107,0.1)' }}>
                    <span className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.6 }}>
                      Guests
                    </span>
                    <span className="text-sm" style={{ color: 'var(--stone-light)' }}>
                      Up to {property.guests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'rgba(184,149,107,0.1)' }}>
                    <span className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.6 }}>
                      Bedrooms
                    </span>
                    <span className="text-sm" style={{ color: 'var(--stone-light)' }}>
                      {property.bedrooms}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b" style={{ borderColor: 'rgba(184,149,107,0.1)' }}>
                    <span className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.6 }}>
                      Century
                    </span>
                    <span className="text-sm" style={{ color: 'var(--stone-light)' }}>
                      {property.century}th Century
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.6 }}>
                      Location
                    </span>
                    <span className="text-sm" style={{ color: 'var(--stone-light)' }}>
                      Korčula Old Town
                    </span>
                  </div>
                </div>

                {property.airbnbUrl && (
                  <a
                    href={property.airbnbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center text-xs tracking-widest uppercase px-6 py-4 mt-8"
                    style={{ background: 'var(--patina)', color: 'var(--stone-light)' }}
                  >
                    Book on Airbnb →
                  </a>
                )}
              </div>

              <a
                href={`/${params.lang}/estates`}
                className="block text-center text-xs tracking-widest uppercase px-6 py-4 mt-4 border"
                style={{ borderColor: 'rgba(245,242,237,0.3)', color: 'var(--stone-light)' }}
              >
                ← Back to Collection
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
