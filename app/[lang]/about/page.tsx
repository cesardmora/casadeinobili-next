export default function AboutPage() {
  return (
    <section className="py-32 lg:py-40 px-6 lg:px-12 min-h-screen" style={{ background: 'var(--ink)' }}>
      <div className="max-w-4xl mx-auto">
        <p className="text-xs tracking-widest uppercase mb-6 text-patina">About Case dei Nobili</p>
        <h1 className="font-display text-5xl md:text-6xl font-light mb-12" style={{ color: 'var(--stone-light)' }}>
          A Living Heritage
        </h1>
        <div className="w-24 h-px mb-12" style={{ background: 'var(--patina)' }} />
        <div className="space-y-8 text-base lg:text-lg font-light leading-relaxed" style={{ color: 'var(--stone)' }}>
          <p>
            Within the medieval walls of Korčula, Case dei Nobili is a curated collection of Gothic and Renaissance residences once belonging to the island's noble families. Carefully restored with respect for their architectural heritage, each house preserves the spirit of centuries past—stone arches, vaulted ceilings, and noble proportions—while offering the comfort and refinement of contemporary living.
          </p>
          <p>
            Just steps from the Cathedral and the quiet rhythm of Korčula's old town, these residences invite guests to experience the Adriatic not as visitors, but as temporary residents of its history.
          </p>
          <p>
            Case dei Nobili is not a hotel collection, but a curated ensemble of historic homes for those who value authenticity, heritage, and a rare sense of place.
          </p>
        </div>
      </div>
    </section>
  );
}
