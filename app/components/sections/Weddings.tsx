'use client';

import { useI18n } from '@/lib/i18n/context';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Weddings() {
  const { t } = useI18n();
  const reveal1 = useScrollReveal();
  const reveal2 = useScrollReveal();
  const reveal3 = useScrollReveal();
  const reveal4 = useScrollReveal();

  return (
    <section
      id="weddings"
      className="py-24 lg:py-40 px-6 lg:px-12 relative overflow-hidden"
      style={{ background: 'var(--adriatic-deep)' }}
    >
      {/* Decorative chapter number */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block" aria-hidden="true">
        <div className="chapter-number absolute top-1/2 right-12 transform -translate-y-1/2">W</div>
      </div>

      <div className="max-w-12xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: image */}
          <div
            ref={reveal1.ref}
            className={`reveal order-2 lg:order-1 ${reveal1.isVisible ? 'visible' : ''}`}
          >
            <div className="grid grid-cols-1 gap-3">
              <div className="relative aspect-[4/5] overflow-hidden group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80"
                  alt="Wedding ceremony"
                  className="w-full h-full object-cover zoom-img"
                  loading="lazy"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-6"
                  style={{
                    background: 'linear-gradient(to top, rgba(13,31,40,0.8), transparent)',
                  }}
                >
                  <p
                    className="text-xs tracking-widest uppercase"
                    style={{ color: 'var(--patina-light)' }}
                  >
                    The Ceremony
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: text content */}
          <div className="flex flex-col justify-center order-1 lg:order-2">
            <div
              ref={reveal1.ref}
              className={`reveal ${reveal1.isVisible ? 'visible' : ''}`}
            >
              <div
                className="inline-flex items-center gap-3 px-5 py-2 border mb-8"
                style={{ borderColor: 'rgba(184,149,107,0.3)', borderRadius: '2px' }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ color: 'var(--patina)' }}
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: 'var(--patina)' }}
                >
                  {t('wed_eyebrow')}
                </span>
              </div>
              <h2
                className="font-display text-4xl md:text-5xl font-light leading-tight mb-8 whitespace-pre-line"
                style={{ color: 'var(--stone-light)' }}
              >
                {t('wed_title')}
              </h2>
            </div>

            <div
              ref={reveal2.ref}
              className={`reveal reveal-delay-2 ${reveal2.isVisible ? 'visible' : ''}`}
            >
              <div className="w-24 h-px mb-8" style={{ background: 'var(--patina)' }} />
              <p
                className="text-base lg:text-lg font-light leading-relaxed mb-10"
                style={{ color: 'var(--stone)', opacity: 0.8 }}
              >
                {t('wed_text')}
              </p>
            </div>

            {/* Features */}
            <div
              ref={reveal3.ref}
              className={`reveal reveal-delay-3 space-y-6 mb-10 ${reveal3.isVisible ? 'visible' : ''}`}
            >
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div
                  className="w-8 h-8 flex-shrink-0 flex items-center justify-center border mt-1"
                  style={{ borderColor: 'var(--patina)' }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ color: 'var(--patina)' }}
                  >
                    <path d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21z" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-sm font-light tracking-wide mb-1"
                    style={{ color: 'var(--stone-light)' }}
                  >
                    {t('wf1_title')}
                  </p>
                  <p
                    className="text-sm font-light"
                    style={{ color: 'var(--stone)', opacity: 0.6 }}
                  >
                    {t('wf1_desc')}
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div
                  className="w-8 h-8 flex-shrink-0 flex items-center justify-center border mt-1"
                  style={{ borderColor: 'var(--patina)' }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: 'var(--patina)' }}
                  >
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-sm font-light tracking-wide mb-1"
                    style={{ color: 'var(--stone-light)' }}
                  >
                    {t('wf2_title')}
                  </p>
                  <p
                    className="text-sm font-light"
                    style={{ color: 'var(--stone)', opacity: 0.6 }}
                  >
                    {t('wf2_desc')}
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div
                  className="w-8 h-8 flex-shrink-0 flex items-center justify-center border mt-1"
                  style={{ borderColor: 'var(--patina)' }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: 'var(--patina)' }}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                </div>
                <div>
                  <p
                    className="text-sm font-light tracking-wide mb-1"
                    style={{ color: 'var(--stone-light)' }}
                  >
                    {t('wf3_title')}
                  </p>
                  <p
                    className="text-sm font-light"
                    style={{ color: 'var(--stone)', opacity: 0.6 }}
                  >
                    {t('wf3_desc')}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div
              ref={reveal4.ref}
              className={`reveal reveal-delay-4 ${reveal4.isVisible ? 'visible' : ''}`}
            >
              <a
                href="mailto:case.dei.nobili@vongriesheim.com?subject=Wedding%20Enquiry"
                className="btn-editorial inline-block"
              >
                {t('wed_btn')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
