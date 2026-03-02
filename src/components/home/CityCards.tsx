import { Link } from 'react-router-dom'
import { cities } from '../../data/cities'
import SectionHeading from '../ui/SectionHeading'

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return String(n)
}

export default function CityCards() {
  // Show first 10 cities (fills 2-row grid on lg screens nicely)
  const displayCities = cities.slice(0, 10)

  return (
    <section className="py-14 md:py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Locations You May Like"
          subtitle="Explore properties across India's top cities"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {displayCities.map((city) => (
            <Link
              key={city.id}
              to={`/properties?city=${encodeURIComponent(city.name)}`}
              className="group relative rounded-xl overflow-hidden aspect-[4/5] block cursor-pointer"
            >
              {/* City image */}
              <img
                src={city.image}
                alt={city.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Border highlight on hover */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-accent/40 transition-colors duration-300" />

              {/* Text content */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                <h3 className="font-heading font-bold text-text-primary text-base md:text-lg leading-tight">
                  {city.name}
                </h3>
                <p className="text-text-secondary text-xs mt-0.5">
                  {formatCount(city.propertyCount)} properties
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
