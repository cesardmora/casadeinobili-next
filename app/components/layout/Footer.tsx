import type { Locale } from '@/types';

export default function Footer({ currentLocale }: { currentLocale: Locale }) {
  return (
    <footer
      id="footer"
      className="py-20 px-6 lg:px-12 border-t"
      style={{ borderColor: 'rgba(184,149,107,0.15)', background: 'var(--adriatic-deep)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-light text-parchment mb-4">
              Case dei <em className="not-italic text-stone">Nobili</em>
            </h3>
            <p className="text-sm font-light text-stone/70 leading-relaxed">
              A curated collection of historic residences on the island of Korčula.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-patina mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <a href={`/${currentLocale}/estates`} className="text-sm font-light text-stone/70 hover:text-parchment transition-colors">
                  The Collection
                </a>
              </li>
              <li>
                <a href={`/${currentLocale}/about`} className="text-sm font-light text-stone/70 hover:text-parchment transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href={`/${currentLocale}/contact`} className="text-sm font-light text-stone/70 hover:text-parchment transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-patina mb-4">Contact</h4>
            <p className="text-sm font-light text-stone/70 mb-2">
              <a href="mailto:case.dei.nobili@vongriesheim.com" className="hover:text-parchment transition-colors">
                case.dei.nobili@vongriesheim.com
              </a>
            </p>
            <p className="text-sm font-light text-stone/70">
              <a href="tel:+385996551938" className="hover:text-parchment transition-colors">
                +385 996 551 938
              </a>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: 'rgba(184,149,107,0.1)' }}>
          <p className="text-xs text-stone/50">
            © {new Date().getFullYear()} Case dei Nobili. All rights reserved.
          </p>
          <p className="text-xs tracking-widest uppercase text-patina/60">
            Korčula, Croatia
          </p>
        </div>
      </div>
    </footer>
  );
}
