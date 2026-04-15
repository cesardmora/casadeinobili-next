import Hero from '@/app/components/sections/Hero';
import About from '@/app/components/sections/About';
import Collection from '@/app/components/sections/Collection';
import Weddings from '@/app/components/sections/Weddings';
import Island from '@/app/components/sections/Island';
import Contact from '@/app/components/sections/Contact';
import type { Locale } from '@/types';

export default function HomePage({ params }: { params: { lang: Locale } }) {
  return (
    <>
      <Hero />
      <About />
      <Collection />
      <Weddings />
      <Island />
      <Contact />
    </>
  );
}
