'use client';

import { useI18n } from '@/lib/i18n/context';
import { useNavScroll } from '@/hooks/useNavScroll';
import { useState } from 'react';
import type { Locale } from '@/types';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar({ currentLocale }: { currentLocale: Locale }) {
  const { t, setLocale } = useI18n();
  const isScrolled = useNavScroll(60);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const locales: { code: Locale; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
    { code: 'hr', label: 'HR' },
  ];

  const handleLangChange = (locale: Locale) => {
    setLocale(locale);
    // Navigate to the same page with new locale
    const segments = pathname.split('/').filter(Boolean);
    const newPath = segments.slice(1).join('/');
    router.push(`/${locale}/${newPath}`);
  };

  const navLinks = [
    { label: t('nav_collection'), href: '#collection' },
    { label: t('nav_about'), href: `/${currentLocale}/about` },
    { label: t('nav_weddings'), href: '#weddings' },
    { label: t('nav_island'), href: '#island' },
    { label: t('nav_contact'), href: '#contact' },
  ];

  return (
    <>
      {/* Main Navigation */}
      <nav
        id="mainNav"
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500 ${
          isScrolled
            ? 'bg-[rgba(13,31,40,0.95)] backdrop-blur-md shadow-[0_1px_0_rgba(184,147,58,0.15)]'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a
          href={`/${currentLocale}`}
          className="nav-logo font-display text-lg md:text-xl font-light tracking-[0.22em] text-parchment uppercase no-underline"
        >
          Case dei{' '}
          <em className="not-italic font-light tracking-[0.3em] text-[0.55em] uppercase align-super opacity-75">
            ESTATES
          </em>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[0.65rem] tracking-[0.18em] uppercase text-parchment no-underline opacity-80 hover:opacity-100 hover:text-gold-light transition-opacity duration-300 hover:color-[#d4aa55] font-sans"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Language switcher + Mobile hamburger */}
        <div className="flex items-center gap-4">
          {/* Language switcher - desktop only */}
          <div className="hidden md:flex items-center gap-0">
            {locales.map((locale, idx) => (
              <button
                key={locale.code}
                onClick={() => handleLangChange(locale.code)}
                className={`text-[0.55rem] tracking-[0.2em] uppercase cursor-pointer font-sans transition-colors duration-300 px-3 py-1 ${
                  idx < locales.length - 1 ? 'border-r border-[rgba(240,232,216,0.2)]' : ''
                } ${
                  currentLocale === locale.code
                    ? 'text-gold'
                    : 'text-parchment/50 hover:text-parchment'
                } bg-none border-none`}
              >
                {locale.label}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobileMenuBtn"
            onClick={() => setMobileMenuOpen(true)}
            className="flex md:hidden items-center justify-center w-11 h-11 bg-transparent border-none cursor-pointer z-[502]"
            aria-label="Open menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-parchment"
            >
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="16" x2="20" y2="16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        id="mobileMenu"
        className={`fixed inset-0 z-[9999] bg-[rgba(13,31,40,0.99)] backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-opacity duration-400 ${
          mobileMenuOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="font-display text-[2.2rem] font-light italic text-parchment no-underline tracking-[0.05em] hover:text-gold transition-colors"
          >
            {link.label}
          </a>
        ))}

        {/* Mobile language switcher */}
        <div className="flex items-center gap-4 mt-4">
          {locales.map((locale) => (
            <button
              key={locale.code}
              onClick={() => {
                handleLangChange(locale.code);
                setMobileMenuOpen(false);
              }}
              className={`text-[0.6rem] tracking-[0.3em] uppercase cursor-pointer font-sans transition-colors duration-300 px-4 py-2 border border-gold/40 ${
                currentLocale === locale.code
                  ? 'text-gold bg-gold/10'
                  : 'text-parchment/50 hover:text-parchment'
              }`}
            >
              {locale.label}
            </button>
          ))}
        </div>

        <button
          id="closeMobileMenu"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-4 text-[0.6rem] tracking-[0.3em] uppercase text-gold bg-none border border-gold/40 px-6 py-3 cursor-pointer font-sans transition-all duration-300 hover:bg-gold/10"
        >
          Close
        </button>
      </div>
    </>
  );
}
