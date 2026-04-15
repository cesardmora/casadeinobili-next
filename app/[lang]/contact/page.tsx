export default function ContactPage() {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-12 min-h-screen" style={{ background: 'var(--ink)' }}>
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-xs tracking-widest uppercase mb-6" style={{ color: 'var(--patina)' }}>
          Contact
        </p>
        <h1 className="font-display text-5xl md:text-6xl font-light mb-12" style={{ color: 'var(--stone-light)' }}>
          Get in Touch
        </h1>
        <div className="w-24 h-px mb-12" style={{ background: 'var(--patina)' }} />
        <p className="text-lg font-light mb-12 max-w-xl mx-auto" style={{ color: 'var(--stone)', opacity: 0.7 }}>
          For bookings, availability enquiries, or information about weddings and private events, contact us directly.
        </p>
        <a
          href="mailto:case.dei.nobili@vongriesheim.com"
          className="inline-block font-display text-2xl md:text-3xl font-light hover:underline mb-8"
          style={{ color: 'var(--stone-light)' }}
        >
          case.dei.nobili@vongriesheim.com
        </a>
        <p className="text-base font-light mb-4">
          <a href="tel:+385996551938" className="hover:underline" style={{ color: 'var(--stone)', opacity: 0.7 }}>
            Concierge: +385 996 551 938
          </a>
        </p>
        <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--patina)', opacity: 0.6 }}>
          Korčula, Croatia
        </p>
      </div>
    </section>
  );
}
