import type { Metadata } from 'next';
import { I18nProvider } from '@/lib/i18n/context';
import { type Locale, defaultLocale } from '@/types';
import Grain from '@/app/components/layout/Grain';
import BackToTop from '@/app/components/layout/BackToTop';
import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Case dei Nobili | A five-century collection in Korčula',
  description:
    'Four historic residences on the island of Korčula. Each one, a livable chapter of Dalmatian history.',
  icons: {
    icon: '/favicon.png',
  },
  openGraph: {
    siteName: 'Case dei Nobili',
    locale: 'en_US',
    type: 'website',
    title: 'Case dei Nobili | A five-century collection in Korčula',
    description:
      'Four historic residences on the island of Korčula. Each one, a livable chapter of Dalmatian history.',
    images: ['/images/og-cover.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case dei Nobili | A five-century collection in Korčula',
    description:
      'Four historic residences on the island of Korčula. Each one, a livable chapter of Dalmatian history.',
    images: ['/images/og-cover.jpg'],
  },
};

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }, { lang: 'hr' }];
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const lang = params.lang || defaultLocale;

  return (
    <I18nProvider initialLocale={lang}>
      <Grain />
      <Navbar currentLocale={lang} />
      <main>{children}</main>
      <Footer currentLocale={lang} />
      <BackToTop />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Case dei Nobili',
            url: 'https://casedeinobili.com',
            description:
              'Four historic residences on the island of Korčula. Each one, a livable chapter of Dalmatian history.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Korčula',
              addressCountry: 'HR',
            },
          }),
        }}
      />
    </I18nProvider>
  );
}
