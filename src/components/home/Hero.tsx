import { ArrowRight } from 'lucide-react'

function Hero() {
  return (
    <section className="grid min-h-[420px] overflow-hidden rounded-2xl bg-brand-secondary md:grid-cols-2">

      {/* Left: Hero text */}
      <div className="flex flex-col justify-center gap-5 px-8 py-12 sm:px-12 lg:px-16">

        <span className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
          Rent smarter. Live better.
        </span>

        <h1 className="max-w-lg text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Find anything.
          <span className="block text-brand-accent">
            Rent everything.
          </span>
        </h1>

        <p className="max-w-md text-base leading-relaxed text-white/75">
          Discover useful things around you. Rent what you need,
          when you need it, to your doorstep.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="/explore"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-3 font-semibold text-brand-secondary transition hover:bg-white"
          >
            Explore rentals
            <ArrowRight size={18} />
          </a>

          <a
            href="/create-listing"
            className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            List an item
          </a>
        </div>

      </div>

      {/* Right: Hero image */}
      <div className="relative min-h-[280px] md:min-h-full">
        <img
          src="/images/hero-image.png"
          alt="Lifestyle products available for rent"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-brand-secondary/40 to-transparent md:bg-gradient-to-r md:from-brand-secondary/20 md:to-transparent" />
      </div>

    </section>
  )
}

export default Hero
