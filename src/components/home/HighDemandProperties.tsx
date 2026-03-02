import { ArrowRight, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { properties } from '../../data/properties'
import Carousel from '../ui/Carousel'
import SectionHeading from '../ui/SectionHeading'
import PropertyCard from '../property/PropertyCard'

export default function HighDemandProperties() {
  // Second slice of the properties array — different set from Recommended
  const highDemand = properties.slice(8, 16)

  return (
    <section className="py-14 md:py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          title="Properties in High Demand"
          subtitle="Move fast — these listings are attracting the most interest right now"
          action={
            <Link
              to="/properties?sort=rating"
              className="flex items-center gap-1.5 text-accent hover:text-accent-hover text-sm font-medium transition-colors"
            >
              View all <ArrowRight size={16} />
            </Link>
          }
        />

        {/* Trending badge row */}
        <div className="flex items-center gap-2 mb-6 -mt-2">
          <TrendingUp size={16} className="text-success" />
          <span className="text-success text-xs font-medium">
            High buyer activity in the last 7 days
          </span>
        </div>

        <Carousel showArrows showDots={false} align="start">
          {highDemand.map((property) => (
            <div
              key={property.id}
              className="min-w-[280px] md:min-w-[320px] pr-4 last:pr-0"
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
