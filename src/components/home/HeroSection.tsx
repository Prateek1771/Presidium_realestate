export default function HeroSection() {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[780px] overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&auto=format&fit=crop"
        alt="Modern Indian real estate"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />

      {/* Dark gradient overlay — heavier at bottom so search bar merges naturally */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/80 via-bg-primary/70 to-bg-primary" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pb-20 md:pb-28">
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs md:text-sm font-medium tracking-wide">
          India&apos;s Most Trusted Property Platform
        </span>

        <h1 className="font-heading font-bold text-text-primary leading-tight mb-4 max-w-3xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
          Find Better Places to{' '}
          <span className="text-accent">Live</span>,{' '}
          <span className="text-accent">Work</span> and{' '}
          <span className="text-accent">Wonder</span>
          <span className="text-text-secondary">...</span>
        </h1>

        <p className="text-text-secondary text-sm md:text-lg max-w-xl">
          The best way to find your dream home in India&apos;s top cities
        </p>

        {/* Quick trust stats */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-8">
          {[
            { value: '1 Lakh+', label: 'Properties' },
            { value: '50+', label: 'Cities' },
            { value: '10K+', label: 'Verified Agents' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl md:text-2xl font-bold font-heading text-text-primary">{stat.value}</p>
              <p className="text-xs md:text-sm text-text-secondary">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
