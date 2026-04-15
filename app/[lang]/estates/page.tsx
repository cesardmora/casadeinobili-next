export default function EstatesPage() {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-12 min-h-screen" style={{ background: 'var(--dark)' }}>
      <div className="max-w-7xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-6 text-patina">The Collection</p>
        <h1 className="font-display text-5xl md:text-6xl font-light mb-12" style={{ color: 'var(--stone-light)' }}>
          Our Estates
        </h1>
        <div className="w-24 h-px mb-12" style={{ background: 'var(--patina)' }} />
        <p className="text-lg font-light mb-16 max-w-2xl" style={{ color: 'var(--stone)' }}>
          Four historic residences, each with its own character and story. Explore the collection and find your perfect Dalmatian retreat.
        </p>
        {/* Full property listing would go here - fetching from Supabase */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-8 border" style={{ borderColor: 'rgba(184,149,107,0.2)' }}>
            <h3 className="font-display text-2xl font-light mb-4" style={{ color: 'var(--stone-light)' }}>
              The XIV Century Duplex
            </h3>
            <p className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.7 }}>
              A Gothic palace in the heart of the old town, dating back to the 14th century.
            </p>
          </div>
          <div className="p-8 border" style={{ borderColor: 'rgba(184,149,107,0.2)' }}>
            <h3 className="font-display text-2xl font-light mb-4" style={{ color: 'var(--stone-light)' }}>
              The Renaissance Palace
            </h3>
            <p className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.7 }}>
              A noble residence with cathedral views from the 15th century.
            </p>
          </div>
          <div className="p-8 border" style={{ borderColor: 'rgba(184,149,107,0.2)' }}>
            <h3 className="font-display text-2xl font-light mb-4" style={{ color: 'var(--stone-light)' }}>
              The KPK House
            </h3>
            <p className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.7 }}>
              Just 40 meters from the Adriatic sea, a charming 16th century home.
            </p>
          </div>
          <div className="p-8 border" style={{ borderColor: 'rgba(184,149,107,0.2)' }}>
            <h3 className="font-display text-2xl font-light mb-4" style={{ color: 'var(--stone-light)' }}>
              The Venetian Towers
            </h3>
            <p className="text-sm font-light" style={{ color: 'var(--stone)', opacity: 0.7 }}>
              Coming Soon — A 17th century tower house with panoramic views.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
